#!/usr/bin/env -S uv run --with shapely
import json
from pathlib import Path
from urllib.request import urlopen

from shapely import from_wkt, make_valid, set_precision
from shapely.geometry import mapping, shape
from shapely.ops import polylabel
from shapely.strtree import STRtree

ROOT = Path(__file__).resolve().parent.parent
MADRID = 'https://raw.githubusercontent.com/soroushkarahrodi79-oss/madrid-tourism-intelligence-lens/main/data/geography/madrid_admin.geojson'
BARCELONA = 'https://opendata-ajuntament.barcelona.cat/data/dataset/808daafa-d9ce-48c0-925a-fa5afdb1ed41/resource/75197dfe-0306-4c5e-9643-34948af07fb6/download'


def fetch(url):
    with urlopen(url) as response:
        return json.load(response)


def build(city, rows, expected, bounds, credit):
    names, geometries = [], []
    for name, geometry in rows:
        geometry = set_precision(make_valid(geometry), 0.0000001)
        assert geometry.geom_type in ('Polygon', 'MultiPolygon') and geometry.is_valid and not geometry.is_empty, name
        names.append(name)
        geometries.append(geometry)
    assert len(names) == expected and len(set(names)) == expected and all(names)
    tree = STRtree(geometries)
    neighbors = [set() for _ in names]
    for i, geometry in enumerate(geometries):
        boundary = geometry.boundary
        # A small tolerance bridges source rounding; shared length excludes corner contacts.
        for j in tree.query(geometry.buffer(0.00001)):
            j = int(j)
            if j > i and boundary.intersection(geometries[j].boundary.buffer(0.00001)).length > 0.00005:
                neighbors[i].add(j)
                neighbors[j].add(i)
    colors = {}
    while len(colors) < len(names):
        i = max((i for i in range(len(names)) if i not in colors),
                key=lambda i: (len({colors[j] for j in neighbors[i] if j in colors}), len(neighbors[i]), -i))
        used = {colors[j] for j in neighbors[i] if j in colors}
        colors[i] = next(c for c in range(6) if c not in used)
    features = []
    for i, (name, geometry) in enumerate(zip(names, geometries)):
        xmin, ymin, xmax, ymax = geometry.bounds
        assert bounds[0] < xmin < xmax < bounds[2] and bounds[1] < ymin < ymax < bounds[3], name
        largest = max(geometry.geoms, key=lambda p: p.area) if geometry.geom_type == 'MultiPolygon' else geometry
        point = polylabel(largest, tolerance=0.00002)
        assert geometry.contains(point)
        assert all(colors[i] != colors[j] for j in neighbors[i])
        features.append({'type': 'Feature', 'properties': {'name': name, 'color': colors[i], 'label': [point.x, point.y]}, 'geometry': mapping(geometry)})
    result = {'type': 'FeatureCollection', 'credit': credit, 'features': features}
    path = ROOT / 'data' / f'{city}.json'
    path.parent.mkdir(exist_ok=True)
    path.write_text(json.dumps(result, ensure_ascii=False, separators=(',', ':')) + '\n')
    print(city, len(features), path.stat().st_size, 'bytes')


def main():
    madrid = fetch(MADRID)
    build('madrid', ((f['properties']['official_name'], shape(f['geometry'])) for f in madrid['features'] if f['properties']['geography_level'] == 'barrio'), 131, (-4.2, 40.2, -3.4, 40.7), 'Ayuntamiento de Madrid, CC BY 4.0; https://datos.madrid.es/dataset/300496-0-barrios-madrid')
    barcelona = fetch(BARCELONA)
    build('barcelona', ((f['nom_barri'], from_wkt(f['geometria_wgs84'])) for f in barcelona), 73, (1.9, 41.2, 2.4, 41.6), 'Ajuntament de Barcelona, CC BY 4.0; https://opendata-ajuntament.barcelona.cat/data/en/dataset/20170706-districtes-barris')


if __name__ == '__main__':
    main()
