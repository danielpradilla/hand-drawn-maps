import json
from math import cos, radians
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

import shapely
from shapely.affinity import scale
from shapely.geometry import Point, shape
from shapely.ops import polylabel
from shapely.strtree import STRtree

LONDON = 'https://services1.arcgis.com/ESMARspQHYMw9BZ9/arcgis/rest/services/Local_Authority_Districts_May_2026_Boundaries_UK_BGC/FeatureServer/0/query'
NEWYORK = 'https://data.cityofnewyork.us/resource/9nt8-h7nd.geojson'


def fetch(url, params):
    with urlopen(url + '?' + urlencode(params), timeout=120) as response:
        return json.load(response)['features']


def generate(city, features, field, count, credit, source):
    assert len(features) == count
    names = [f['properties'][field] for f in features]
    assert all(names) and len(set(names)) == count
    geometries = [shapely.make_valid(shape(f['geometry'])) for f in features]
    assert all(g.geom_type in ('Polygon', 'MultiPolygon') and not g.is_empty for g in geometries)
    if city == 'newyork' and shapely.coverage_is_valid(geometries):
        geometries = list(shapely.coverage_simplify(geometries, 0.00004))
    geometries = [shapely.set_precision(g, 0.000001) for g in geometries]
    assert all(g.is_valid and g.geom_type in ('Polygon', 'MultiPolygon') and not g.is_empty for g in geometries)
    tree = STRtree(geometries)
    neighbors = [set() for _ in geometries]
    for i, g in enumerate(geometries):
        for j in tree.query(g.buffer(0.000005)):
            j = int(j)
            if j <= i:
                continue
            # A shared edge counts; isolated point contacts do not.
            if g.boundary.intersection(geometries[j].boundary.buffer(0.000005)).length > 0.0001:
                neighbors[i].add(j)
                neighbors[j].add(i)
    colors = {}
    while len(colors) < count:
        i = max((i for i in range(count) if i not in colors),
                key=lambda i: (len({colors[j] for j in neighbors[i] if j in colors}), len(neighbors[i])))
        used = {colors[j] for j in neighbors[i] if j in colors}
        available = [c for c in range(6) if c not in used]
        assert available, f'{city}: cannot color {names[i]}'
        colors[i] = min(available, key=lambda c: sum(v == c for v in colors.values()))
    output = []
    for i, (name, geometry) in enumerate(zip(names, geometries)):
        part = max(geometry.geoms, key=lambda p: p.area) if geometry.geom_type == 'MultiPolygon' else geometry
        # Correct the longitude scale before choosing a visually central label.
        factor = cos(radians(part.centroid.y))
        label = polylabel(scale(part, xfact=factor, origin=(0, 0)), tolerance=0.00001)
        point = [round(label.x / factor, 6), round(label.y, 6)]
        assert geometry.contains(Point(point))
        assert all(colors[i] != colors[j] for j in neighbors[i])
        geometry = json.loads(shapely.to_geojson(shapely.orient_polygons(geometry)), parse_float=lambda x: round(float(x), 6))
        output.append({'type': 'Feature', 'properties': {'name': name, 'color': colors[i], 'label': point}, 'geometry': geometry})
    Path(f'data/{city}.json').write_text(json.dumps({'type': 'FeatureCollection', 'credit': credit, 'source': source, 'features': output}, separators=(',', ':')) + '\n')
    print(city, len(output), 'features', sum(map(len, neighbors)) // 2, 'adjacencies')


generate('london', fetch(LONDON, {'where': "LAD26CD LIKE 'E09%'", 'outFields': 'LAD26NM,LAD26CD', 'outSR': '4326', 'f': 'geojson'}), 'LAD26NM', 33, 'ONS © Crown copyright and database right 2026 (OGL v3.0)', LONDON)
generate('newyork', fetch(NEWYORK, {'$limit': 1000, '$order': 'nta2020'}), 'ntaname', 262, 'NYC Department of City Planning · 2020 NTAs', 'https://data.cityofnewyork.us/City-Government/2020-Neighborhood-Tabulation-Areas-NTAs-/9nt8-h7nd')
