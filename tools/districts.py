# /// script
# requires-python = ">=3.11"
# dependencies = ["duckdb>=1.5", "mapbox-vector-tile>=2", "shapely>=2.1"]
# ///
"""Generate named district maps from Overture and the OpenFreeMap tile extracts.

Run after the layer extraction: uv run tools/districts.py [city ...]
Inputs: destinations.json, /tmp/paper-neighborhoods-places/{city}.json and data/{city}-layers.json.
Run with --fetch-overture [city ...] first to cache the real division polygons.
"""
import json
import math
import sys
from concurrent.futures import ThreadPoolExecutor
from functools import lru_cache
from pathlib import Path
from urllib.request import urlopen
from xml.etree import ElementTree

import mapbox_vector_tile
from shapely import MultiPoint, Point, box, from_wkb, make_valid, set_precision, voronoi_polygons
from shapely.affinity import scale, translate
from shapely.geometry import mapping, shape
from shapely.ops import polygonize, polylabel, unary_union
from shapely.strtree import STRtree

from layers import get

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
EXTRACTS = Path("/tmp/paper-neighborhoods-places")
ORIGINAL = {"geneva", "paris", "london", "newyork", "madrid", "barcelona", "berlin", "amsterdam"}
CREDIT = "© OpenStreetMap contributors · © OpenMapTiles · OpenFreeMap; estimated neighbourhood boundaries"
SOURCE = "https://openfreemap.org/"
OVERTURE = "https://docs.overturemaps.org/guides/divisions/"
OVERTURE_CREDIT = "Overture Maps Foundation · © OpenStreetMap contributors · OpenFreeMap water (ODbL)"
LICENSE = "https://opendatacommons.org/licenses/odbl/"
OVERTURE_RELEASE = "2026-12-16.0"
OVERTURE_BUCKET = "https://overturemaps-us-west-2.s3.us-west-2.amazonaws.com/"


def polygons(geom):
    if geom.is_empty:
        return []
    if geom.geom_type == "Polygon":
        return [geom]
    if hasattr(geom, "geoms"):
        return [p for part in geom.geoms for p in polygons(part)]
    return []


@lru_cache
def tile_template():
    return json.loads(get("https://tiles.openfreemap.org/planet"))["tiles"][0]


def detailed_places(extent, zoom):
    n = 2 ** zoom
    w, s, e, north = extent.bounds
    def tile(lon, lat):
        return int((lon + 180) * n / 360), int((1 - math.asinh(math.tan(math.radians(lat))) / math.pi) * n / 2)

    def fetch(tile_xy):
        x, y = tile_xy
        data = mapbox_vector_tile.decode(get(tile_template().format(z=zoom, x=x, y=y)),
                                        default_options={"y_coord_down": True}).get("place", {})
        result = []
        for feature in data.get("features", []):
            properties = feature["properties"]
            name = properties.get("name:en") or properties.get("name")
            if not name or feature["geometry"]["type"] != "Point":
                continue
            a, b = feature["geometry"]["coordinates"]
            size = data["extent"]
            lon = (x + a / size) * 360 / n - 180
            lat = math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * (y + b / size) / n))))
            result.append({"name": name, "point": [lon, lat], "kind": properties.get("class")})
        return result

    x0, y0 = tile(w, north)
    x1, y1 = tile(e, s)
    with ThreadPoolExecutor(12) as pool:
        return [p for places in pool.map(fetch, ((x, y) for x in range(x0, x1 + 1)
                                                 for y in range(y0, y1 + 1))) for p in places]


def overture_path(city_id):
    return EXTRACTS.parent / f"paper-neighborhoods-areas-{city_id}.json"


def frame(city):
    lon, lat = city["lon"], city["lat"]
    # Stay inside the layer extent so the water mask covers the whole district map.
    dy = city["width"] * 0.88 / 111.32
    dx = dy / math.cos(math.radians(lat))
    return box(lon - dx, lat - dy, lon + dx, lat + dy), dx, dy


def fetch_overture(cities):
    import duckdb

    prefix = f"release/{OVERTURE_RELEASE}/theme=divisions/type=division_area/"
    with urlopen(OVERTURE_BUCKET + "?list-type=2&prefix=" + prefix, timeout=30) as reply:
        files = [OVERTURE_BUCKET + key.text for key in ElementTree.parse(reply).findall(".//{*}Key")]
    assert files, "no Overture division_area parquet files"
    query = """
        SELECT coalesce(map_extract_value(names.common, 'en'), names.primary),
               subtype, admin_level, hex(st_aswkb(geometry))
        FROM read_parquet(?)
        WHERE bbox.xmax >= ? AND bbox.xmin <= ? AND bbox.ymax >= ? AND bbox.ymin <= ?
          AND subtype IN ('neighborhood', 'borough', 'localadmin', 'locality')
          AND bbox.xmax - bbox.xmin < 0.9 AND bbox.ymax - bbox.ymin < 0.9
    """

    def fetch(city):
        path = overture_path(city["id"])
        if path.exists():
            return
        w, s, e, n = frame(city)[0].bounds
        with db.cursor() as cursor:
            rows = cursor.execute(query, [files, w, e, s, n]).fetchall()
        tmp = path.with_suffix(".tmp")
        tmp.write_text(json.dumps([row for row in rows if row[0]]))
        tmp.replace(path)
        print(f"{city['id']}: loaded {len(rows)} Overture areas", flush=True)

    with (duckdb.connect(config={"threads": 8, "enable_http_metadata_cache": True}) as db,
          ThreadPoolExecutor(6) as pool):
        list(pool.map(fetch, cities))


def official_areas(city_id, land, extent):
    path = overture_path(city_id)
    if not path.exists():
        return [], False
    core = land.intersection(scale(extent, xfact=0.57, yfact=0.57))
    tiers = {}
    for name, kind, level, wkb in json.loads(path.read_text()):
        geom = make_valid(from_wkb(bytes.fromhex(wkb)))
        if geom.area > 2 * land.area:
            continue
        clipped = unary_union(polygons(geom.intersection(land)))
        if clipped.area < 0.0015 * land.area or clipped.intersection(core).area > 0.36 * core.area:
            continue
        tier = tiers.setdefault((kind, level), {})
        tier[name] = unary_union([tier[name], clipped]) if name in tier else clipped
    # Prefer one administrative tier. Keep the finer divisions when Overture
    # assigns nested boundaries the same subtype, and remove shared slivers.
    options = []
    for tier in tiers.values():
        if len(tier) < 5:
            continue
        accepted = []
        names, geoms = zip(*tier.items())
        tree = STRtree(geoms)
        ranked = sorted(range(len(geoms)), key=lambda i: (geoms[i].area, names[i]))
        real = {}
        for i in ranked:
            geom = geoms[i]
            overlap = [real[j] for j in tree.query(geom, predicate="intersects") if j in real]
            clean = unary_union(polygons(geom.difference(unary_union(overlap)))) if overlap else geom
            if clean.area >= 0.80 * geom.area:
                real[i] = clean
                accepted.append((names[i], clean))
        covered = unary_union(list(real.values()))
        default_coverage = covered.intersection(core).area / core.area if core.area else 0
        if len(real) >= 5 and (default_coverage >= 0.20 or covered.area >= 0.25 * land.area):
            complete = default_coverage >= 0.65
            score = min(len(real), 35) * (0.25 + default_coverage) * covered.area
            options.append((complete, score, sorted(accepted)))
    if not options:
        return [], False
    complete, _, accepted = max(options, key=lambda x: x[:2])
    if complete:
        # A well-mapped periphery can hide a hole in the city centre.
        centre = land.intersection(scale(extent, xfact=0.273, yfact=0.273))
        covered = unary_union([geom for _, geom in accepted])
        if centre.difference(covered).area > centre.area * 0.02:
            # Keep the unclaimed portion of a parent district around smaller neighborhoods.
            used = {name for name, _ in accepted}
            parents = [(name, g) for tier in tiers.values() for name, g in tier.items() if g.intersects(centre)]
            for name, geom in sorted(parents, key=lambda pair: pair[1].area):
                if name in used:
                    continue
                rest = unary_union(polygons(geom.difference(covered)))
                if rest.area >= geom.area * 0.35 and rest.intersection(centre).area > centre.area * 0.005:
                    accepted.append((name, rest))
                    used.add(name)
                    covered = covered.union(rest)
            complete = centre.difference(covered).area <= centre.area * 0.02
    return accepted, complete


def estimated_areas(city, extract, land, extent, dx, dy, existing):
    lon, lat = city["lon"], city["lat"]
    ratio = dy / dx
    priority = {"neighbourhood": 0, "neighborhood": 0, "quarter": 1, "suburb": 2,
                "town": 3, "village": 4, "hamlet": 5, "locality": 6, "city": 7}

    def seeds(places):
        candidates = sorted(places, key=lambda p: (
            priority.get(str(p.get("kind", "")).lower(), 8),
            (p["point"][0] - lon) ** 2 * ratio ** 2 + (p["point"][1] - lat) ** 2,
            p["name"].casefold()))
        points, names, seen = [], [], set(existing)
        for item in candidates:
            name = item["name"].strip()
            point = Point(item["point"])
            key = name.casefold()
            if not name or key in seen or not land.covers(point) or (key == city["name"].casefold() and len(places) > 10):
                continue
            scaled = Point((point.x - lon) * ratio, point.y - lat)
            if any(scaled.distance(other) < dy / 12 for other in points):
                continue
            seen.add(key)
            names.append(name)
            points.append(scaled)
            if len(points) == 64:
                break
        return names, points

    places = extract["places"]
    names, points = seeds(places)
    for zoom in (13, 14):
        if len(points) >= 10:
            break
        places += detailed_places(extent, zoom)
        names, points = seeds(places)
    assert len(points) >= 2, f"{city['id']}: only {len(points)} named land places"

    def unproject(geom):
        return translate(scale(geom, xfact=1 / ratio, yfact=1, origin=(0, 0)), xoff=lon, yoff=lat)

    cells = voronoi_polygons(MultiPoint(points), extend_to=box(-dy, -dy, dy, dy), ordered=True)
    seeds_tree = STRtree([unproject(p) for p in points])
    owned = [[] for _ in points]
    for face in polygonize(unary_union([shape(g) for g in extract["boundaries"]])):
        # Closed administrative faces with one matching place seed replace bisectors.
        if not (extent.area / 1000 < face.area < extent.area / 6) or not extent.covers(face):
            continue
        indices = seeds_tree.query(face, predicate="contains")
        if len(indices) == 1:
            owned[indices[0]].append(face)
    fixed = unary_union([face for faces in owned for face in faces])
    return [(name, unary_union([unproject(cell).difference(fixed), *faces]).intersection(land))
            for name, cell, faces in zip(names, cells.geoms, owned)]


def build(city):
    city_id = city["id"]
    extract = json.loads((EXTRACTS / f"{city_id}.json").read_text())
    layers = json.loads((DATA / f"{city_id}-layers.json").read_text())
    extent, dx, dy = frame(city)
    water = unary_union([shape(g) for g in layers["water"]])
    land = make_valid(extent.difference(water))
    assert not land.is_empty, f"{city_id}: no land"

    real, complete = official_areas(city_id, land, extent)
    named = [(name, geom, False) for name, geom in real]
    if not complete:
        claimed = unary_union([geom for _, geom in real])
        estimated = estimated_areas(city, extract, land, extent, dx, dy,
                                    {name.casefold() for name, _ in real})
        named.extend((name, geom.difference(claimed), True) for name, geom in estimated)

    names, geometries, estimates = [], [], []
    for name, geom, estimate in named:
        if geom.area >= 0.0002 * land.area:
            cleaned = unary_union(polygons(set_precision(make_valid(geom), 0.000001)))
            if not cleaned.is_empty:
                names.append(name)
                geometries.append(cleaned)
                estimates.append(estimate)
    assert len(geometries) >= 2, f"{city_id}: no neighbourhood coverage"

    # Color actual shared edges, not corner contacts.
    neighbors = [set() for _ in geometries]
    tree = STRtree(geometries)
    for i, geom in enumerate(geometries):
        for j in tree.query(geom.buffer(0.000002), predicate="intersects"):
            j = int(j)
            if j < i and geom.boundary.intersection(geometries[j].boundary.buffer(0.000002)).length > 0.00003:
                neighbors[i].add(j)
                neighbors[j].add(i)
    colors = {}
    while len(colors) < len(geometries):
        i = max((i for i in range(len(geometries)) if i not in colors),
                key=lambda i: (len({colors[n] for n in neighbors[i] if n in colors}), len(neighbors[i]), -i))
        used = {colors[n] for n in neighbors[i] if n in colors}
        colors[i] = next(c for c in range(6) if c not in used)

    features = []
    for i, geom in enumerate(geometries):
        assert geom.is_valid and geom.geom_type in ("Polygon", "MultiPolygon")
        part = max(polygons(geom), key=lambda p: p.area)
        label = polylabel(part, tolerance=0.00002)
        assert geom.contains(label) and all(colors[i] != colors[j] for j in neighbors[i])
        features.append({"type": "Feature", "properties": {"name": names[i], "color": colors[i],
                         "label": [label.x, label.y], "approximate": estimates[i]}, "geometry": mapping(geom)})
    result = {"type": "FeatureCollection", "approximate": any(estimates),
              "credit": CREDIT if not real else OVERTURE_CREDIT,
              "source": OVERTURE if real else SOURCE, "license": LICENSE, "features": features}
    if real:
        result["release"] = OVERTURE_RELEASE
        result["attribution"] = "https://docs.overturemaps.org/attribution/#divisions"
        if any(estimates):
            result["credit"] = f"{OVERTURE_CREDIT} · OpenMapTiles; estimated neighbourhood boundaries"
            result["sources"] = [OVERTURE, SOURCE]
    (DATA / f"{city_id}.json").write_text(json.dumps(result, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"{city_id}: {len(features) - sum(estimates)} Overture, {sum(estimates)} estimated neighbourhoods, "
          f"{sum(map(len, neighbors)) // 2} edges", flush=True)


def main():
    cities = json.loads((ROOT / "destinations.json").read_text())
    args = sys.argv[1:]
    download = "--fetch-overture" in args
    selected = set(args) - {"--fetch-overture"}
    available = {c["id"] for c in cities} - ORIGINAL
    assert selected <= available, f"unknown or original cities: {selected - available}"
    cities = [c for c in cities if c["id"] in (selected or available)]
    if download:
        fetch_overture(cities)
    else:
        for city in cities:
            build(city)


if __name__ == "__main__":
    main()
