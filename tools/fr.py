import gzip
import json
from pathlib import Path
from urllib.parse import urlencode
from urllib.request import urlopen

from shapely import make_valid
from shapely.geometry import mapping, shape
from shapely.ops import polylabel, unary_union

ROOT = Path(__file__).resolve().parent.parent
GENEVA = "https://vector.sitg.ge.ch/arcgis/rest/services/OCS_SECTEURS_STATISTIQUES/MapServer/0/query"
PARIS = "https://opendata.paris.fr/api/explore/v2.1/catalog/datasets/quartier_paris/exports/geojson"
NAMES = {
    "01": "Cité-Centre", "02": "Saint-Gervais", "03": "Grottes-Délices",
    "04": "Pâquis", "11": "Champel-Roseraie", "12": "Cluse-Philosophes",
    "13": "Jonction-Plainpalais", "14": "Bâtie-Acacias", "21": "Eaux-Vives",
    "22": "Florissant-Malagnou", "31": "Sécheron-Prieuré", "32": "ONU-Rigot",
    "33": "Grand-Pré-Vermont", "34": "Bouchet-Moillebeau",
    "35": "Charmilles-Châtelaine", "36": "Saint-Jean-Aïre",
}


def fetch(url):
    with urlopen(url, timeout=90) as response:
        body = response.read()
        return json.loads(gzip.decompress(body) if body.startswith(b"\x1f\x8b") else body)


def polygon(geometry):
    geom = make_valid(shape(geometry))
    if geom.geom_type == "GeometryCollection":
        geom = unary_union([g for g in geom.geoms if g.geom_type in ("Polygon", "MultiPolygon")])
    assert geom.geom_type in ("Polygon", "MultiPolygon") and geom.is_valid and not geom.is_empty
    return geom


def build(city, features, count, credit, source, bounds):
    assert len(features) == count
    features.sort(key=lambda f: f["name"])
    assert len({f["name"] for f in features}) == count
    geometries = [polygon(f["geometry"]) for f in features]
    neighbors = [set() for _ in features]
    for i, a in enumerate(geometries):
        for j in range(i):
            b = geometries[j]
            # Ignore point contacts while catching minor coordinate discrepancies.
            if a.boundary.intersection(b.boundary.buffer(0.000001)).length > 0.00002:
                neighbors[i].add(j)
                neighbors[j].add(i)
    colors = {}
    while len(colors) < count:
        i = max((i for i in range(count) if i not in colors),
                key=lambda i: (len({colors[n] for n in neighbors[i] if n in colors}), len(neighbors[i]), -i))
        used = {colors[n] for n in neighbors[i] if n in colors}
        colors[i] = next(c for c in range(6) if c not in used)
    result = []
    for i, (f, geom) in enumerate(zip(features, geometries)):
        part = max(geom.geoms, key=lambda g: g.area) if geom.geom_type == "MultiPolygon" else geom
        point = polylabel(part, tolerance=0.00001)
        assert geom.contains(point)
        minx, miny, maxx, maxy = geom.bounds
        assert bounds[0] < minx <= maxx < bounds[2] and bounds[1] < miny <= maxy < bounds[3]
        assert all(colors[i] != colors[n] for n in neighbors[i])
        result.append({"type": "Feature", "properties": {"name": f["name"], "color": colors[i],
                       "label": [point.x, point.y]}, "geometry": mapping(geom)})
    output = {"type": "FeatureCollection", "credit": credit, "source": source, "features": result}
    (ROOT / "data" / f"{city}.json").write_text(json.dumps(output, ensure_ascii=False, separators=(",", ":")) + "\n")
    print(f"{city}: {count} polygons, {sum(map(len, neighbors)) // 2} adjacency edges, no color conflicts")


geneva = fetch(GENEVA + "?" + urlencode({"where": "NO_COM_FEDERAL=6621", "outFields": "CODE_SECTEUR", "outSR": "4326", "f": "geojson"}))
assert {f["properties"]["CODE_SECTEUR"] for f in geneva["features"]} == set(NAMES)
build("geneva", [{"name": NAMES[f["properties"]["CODE_SECTEUR"]], "geometry": f["geometry"]} for f in geneva["features"]], 16,
      "© SITG / OCSTAT", "https://sitg.ge.ch/jeudonnees/ocs-secteurs-statistiques", (6.0, 46.1, 6.3, 46.3))
paris = fetch(PARIS)
build("paris", [{"name": f["properties"]["l_qu"], "geometry": f["geometry"]} for f in paris["features"]], 80,
      "© Ville de Paris (ODbL)", "https://opendata.paris.fr/explore/dataset/quartier_paris/", (2.1, 48.7, 2.5, 49.0))
