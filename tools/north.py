import json
from urllib.parse import urlencode
from urllib.request import urlopen

from shapely import make_valid, orient_polygons, set_precision
from shapely.geometry import MultiPolygon, Point, mapping, shape
from shapely.ops import polylabel
from shapely.strtree import STRtree

BERLIN = 'https://gdi.berlin.de/services/wfs/alkis_ortsteile'
AMSTERDAM = 'https://api.data.amsterdam.nl/v1/gebieden/wijken/'


def fetch(url):
    with urlopen(url, timeout=120) as response:
        return json.load(response)


def polygonal(geom):
    if geom.geom_type == 'Polygon':
        return geom
    if geom.geom_type == 'MultiPolygon':
        return geom
    parts = []
    for child in geom.geoms:
        if child.geom_type == 'Polygon':
            parts.append(child)
        elif child.geom_type == 'MultiPolygon':
            parts.extend(child.geoms)
    assert parts
    return parts[0] if len(parts) == 1 else MultiPolygon(parts)


def create(city, features, name_key, expected, bounds, credit):
    assert len(features) == expected, (city, len(features))
    names = [f['properties'][name_key] for f in features]
    assert all(isinstance(n, str) and n for n in names)
    assert len(set(names)) == len(names)
    geoms = [polygonal(set_precision(polygonal(make_valid(shape(f['geometry']))), 0.000001)) for f in features]
    for geom in geoms:
        assert geom.is_valid and not geom.is_empty
        x1, y1, x2, y2 = geom.bounds
        assert bounds[0] < x1 <= x2 < bounds[2] and bounds[1] < y1 <= y2 < bounds[3]

    boundaries = [set_precision(geom.boundary, 0) for geom in geoms]
    buffers = [make_valid(boundary.buffer(0.000002)) for boundary in boundaries]
    tree = STRtree(buffers)
    neighbors = [set() for _ in geoms]
    for i, boundary in enumerate(boundaries):
        for j in tree.query(boundary):
            j = int(j)
            if j <= i:
                continue
            # Nearby matching boundaries count; a point contact alone does not.
            shared = boundary.intersection(buffers[j]).length
            if shared > 0.00005:
                neighbors[i].add(j)
                neighbors[j].add(i)

    colors = [None] * len(geoms)

    def color(remaining):
        if not remaining:
            return True
        i = max(remaining, key=lambda n: (len({colors[j] for j in neighbors[n] if colors[j] is not None}), len(neighbors[n])))
        used = {colors[j] for j in neighbors[i]}
        for value in range(6):
            if value not in used:
                colors[i] = value
                if color(remaining - {i}):
                    return True
        colors[i] = None
        return False

    assert color(set(range(len(geoms))))
    assert all(colors[i] != colors[j] for i in range(len(geoms)) for j in neighbors[i])
    output = []
    for name, geom, value in zip(names, geoms, colors):
        part = max(geom.geoms, key=lambda g: g.area) if geom.geom_type == 'MultiPolygon' else geom
        point = polylabel(part, tolerance=0.00002)
        label = [round(point.x, 6), round(point.y, 6)]
        assert geom.contains(Point(label))
        output.append({'type': 'Feature', 'properties': {'name': name, 'color': value, 'label': label}, 'geometry': mapping(orient_polygons(geom))})
    result = {'type': 'FeatureCollection', 'credit': credit, 'features': output}
    with open(f'data/{city}.json', 'w') as stream:
        json.dump(result, stream, ensure_ascii=False, separators=(',', ':'))
    print(city, len(output), 'features', len(set(colors)), 'colors')


query = urlencode({'service': 'WFS', 'version': '2.0.0', 'request': 'GetFeature', 'typeNames': 'alkis_ortsteile:ortsteile', 'outputFormat': 'application/json', 'srsName': 'urn:ogc:def:crs:OGC:1.3:CRS84'})
berlin = fetch(BERLIN + '?' + query)
assert berlin['numberMatched'] == berlin['numberReturned'] == len(berlin['features'])
create('berlin', berlin['features'], 'nam', 97, (13.0, 52.2, 13.9, 52.8), 'Geoportal Berlin / ALKIS Ortsteile, dl-de/zero-2-0 — ' + BERLIN)

url = AMSTERDAM + '?_format=geojson&_pageSize=1000'
features = []
while url:
    page = fetch(url)
    features.extend(f for f in page['features'] if f['properties']['eindGeldigheid'] is None)
    url = next((link['href'] for link in page['_links'] if link['rel'] == 'next'), None)
create('amsterdam', features, 'naam', 110, (4.6, 52.2, 5.2, 52.6), 'Gemeente Amsterdam, Gebieden: wijken — ' + AMSTERDAM)
