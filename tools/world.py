# /// script
# requires-python = ">=3.11"
# dependencies = ["mapbox-vector-tile>=2", "shapely>=2"]
# ///
"""Generate new destination layers and district inputs from OpenFreeMap z12 tiles."""
import json
import math
import sys
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import mapbox_vector_tile
import shapely
from shapely.geometry import MultiLineString, box, shape
from shapely.ops import unary_union

from layers import CREDIT, DATA, Z, get, lonlat, parts, serialise, tile_of

ROOT = DATA.parent
CACHE = Path('/tmp/paper-neighborhoods-tiles')
PLACES = Path('/tmp/paper-neighborhoods-places')
ORIGINAL = {'geneva', 'paris', 'london', 'newyork', 'madrid', 'barcelona', 'berlin', 'amsterdam'}
# Tokyo's wards appear as cities in the tile schema.
PLACE_CLASSES = {'neighbourhood', 'neighborhood', 'quarter', 'suburb', 'district', 'village',
                 'hamlet', 'borough', 'town', 'locality', 'city'}
ROAD_CLASSES = {'motorway': 9, 'trunk': 7, 'primary': 5, 'secondary': 3, 'tertiary': 2, 'minor': 1}
BUDGETS = {'water': 92_000, 'parks': 62_000, 'roads': 224_000, 'minor': 220_000}


def tile(template, xy):
    x, y = xy
    path = CACHE / str(Z) / str(x) / f'{y}.pbf'
    if path.exists():
        raw = path.read_bytes()
    else:
        raw = get(template.format(z=Z, x=x, y=y))
        path.parent.mkdir(parents=True, exist_ok=True)
        path.write_bytes(raw)
    return xy, mapbox_vector_tile.decode(raw, default_options={'y_coord_down': True})


def extract(xy, tile_data, extent):
    x, y = xy
    found = {k: [] for k in ('water', 'parks', 'places', 'boundaries', *ROAD_CLASSES)}
    for layer_name in ('water', 'park', 'landcover', 'transportation', 'place', 'boundary'):
        layer = tile_data.get(layer_name)
        if not layer:
            continue
        size = layer['extent']
        for feature in layer['features']:
            p = feature['properties']
            cls = p.get('class', '')
            if layer_name == 'place':
                if cls not in PLACE_CLASSES:
                    continue
                name = p.get('name:en') or p.get('name_en') or p.get('name:latin') or p.get('name_int') or p.get('name')
                if not name or feature['geometry']['type'] != 'Point':
                    continue
                a, b = feature['geometry']['coordinates']
                point = lonlat(x + a / size, y + b / size)
                if extent.covers(shapely.Point(point)):
                    found['places'].append({'name': name, 'point': [round(v, 5) for v in point], 'kind': cls})
                continue
            if layer_name == 'boundary':
                if p.get('maritime') or p.get('admin_level', 0) < 6:
                    continue
                kind, dim = 'boundaries', 1
            elif layer_name == 'water' and not p.get('intermittent') and p.get('brunnel') != 'tunnel' and cls != 'swimming_pool':
                kind, dim = 'water', 2
            elif layer_name == 'park' or layer_name == 'landcover' and (cls == 'wood' or p.get('subclass') in ('park', 'garden')):
                kind, dim = 'parks', 2
            elif layer_name == 'transportation' and p.get('brunnel') != 'tunnel' and cls in ROAD_CLASSES:
                kind, dim = cls, 1
            else:
                continue
            g = shape(feature['geometry'])
            if shapely.get_dimensions(g) != dim:
                continue
            g = shapely.clip_by_rect(shapely.make_valid(g), 0, 0, size, size)
            for part in parts(shapely.make_valid(g), dim):
                transformed = shapely.transform(part, lambda coords: [lonlat(x + a / size, y + b / size) for a, b in coords])
                for piece in parts(transformed.intersection(extent), dim):
                    found[kind].append(piece)
    return found


def compact(kind, groups, center, dx, dy):
    dim = 2 if kind in ('water', 'parks') else 1
    ranked = []
    for weight, geometries in groups:
        if dim == 1:
            geometries = parts(shapely.line_merge(MultiLineString(geometries)), 1)
        for g in geometries:
            for piece in parts(g.simplify(0.00009 if dim == 2 else 0.00008), dim):
                size = piece.area if dim == 2 else piece.length
                if size < (1e-7 if dim == 2 else 0.00035):
                    continue
                west, south, east, north = piece.bounds
                distance = math.hypot((west + east - 2 * center[0]) / (2 * dx),
                                      (south + north - 2 * center[1]) / (2 * dy))
                rank = size * weight / (1 + distance ** 2 if dim == 1 else 1)
                ranked.append((rank, piece))
    result, available = [], BUDGETS[kind]
    for _, piece in sorted(ranked, key=lambda pair: pair[0], reverse=True):
        if available < 90:
            break
        for item in parts(shapely.set_precision(piece, 1e-5), dim):
            if item.is_valid and not item.is_empty:
                encoded = json.dumps(serialise(item), separators=(',', ':'))
                if len(encoded) + 1 <= available:
                    result.append(encoded)
                    available -= len(encoded) + 1
    return '[' + ','.join(result) + ']'


def save(path, text):
    temporary = path.with_suffix('.tmp')
    temporary.write_text(text)
    temporary.replace(path)


def build(city, template):
    lon, lat, width = city['lon'], city['lat'], city['width']
    dx = width * 0.9 / (111.32 * math.cos(math.radians(lat)))
    dy = width * 0.9 * 940 / (111.32 * 920)
    extent = box(lon - dx, lat - dy, lon + dx, lat + dy)
    x0, y0 = tile_of(lon - dx, lat + dy)
    x1, y1 = tile_of(lon + dx, lat - dy)
    tiles = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
    found = {k: [] for k in ('water', 'parks', 'places', 'boundaries', *ROAD_CLASSES)}
    with ThreadPoolExecutor(max_workers=4) as pool:
        for xy, data in pool.map(lambda xy: tile(template, xy), tiles):
            for k, values in extract(xy, data, extent).items():
                found[k].extend(values)

    water = unary_union(found['water'])
    parks = unary_union(found['parks']).difference(water)
    groups = {
        'water': [(1, parts(water, 2))],
        'parks': [(1, parts(parks, 2))],
        'roads': [(weight, found[k]) for k, weight in ROAD_CLASSES.items() if k != 'minor'],
        'minor': [(1, found['minor'])],
    }
    layers = {k: compact(k, v, (lon, lat), dx, dy) for k, v in groups.items()}
    assert layers['roads'] != '[]' and layers['minor'] != '[]', f"{city['id']}: missing road network"
    unique_places = {(p['name'], tuple(p['point']), p['kind']): p for p in found['places']}
    boundaries = [serialise(g.simplify(0.00008)) for g in found['boundaries'] if g.length > 0.0003]
    assert all(len(g['coordinates']) >= 2 for g in boundaries)
    PLACES.mkdir(parents=True, exist_ok=True)
    path = DATA / f"{city['id']}-layers.json"
    metadata = json.dumps({'credit': CREDIT, 'source': 'https://openfreemap.org/'}, ensure_ascii=False, separators=(',', ':'))
    payload = '{' + ','.join(f'"{k}":{v}' for k, v in layers.items()) + ',' + metadata[1:]
    assert len(payload.encode()) <= 600_000, f"{city['id']}: layer budget exceeded"
    save(path, payload)
    save(PLACES / f"{city['id']}.json", json.dumps({'places': list(unique_places.values()), 'boundaries': boundaries}, ensure_ascii=False, separators=(',', ':')))
    print(f"{city['id']}: {len(tiles)} tiles, {path.stat().st_size // 1024} KiB, "
          f"places={len(unique_places)}, boundaries={len(boundaries)}", flush=True)


if __name__ == '__main__':
    assert lonlat(2048, 2048) == (0.0, 0.0) and tile_of(*lonlat(2116.5, 1459.5)) == (2116, 1459)
    cities = json.loads((ROOT / 'destinations.json').read_text())
    requested = set(sys.argv[1:])
    selected = [c for c in cities if c['id'] not in ORIGINAL and (not requested or c['id'] in requested)]
    assert not requested or requested == {c['id'] for c in selected}, 'unknown or original city requested'
    template = json.loads(get('https://tiles.openfreemap.org/planet'))['tiles'][0]
    for city in selected:
        build(city, template)
