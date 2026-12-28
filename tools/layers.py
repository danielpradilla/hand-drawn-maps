# /// script
# requires-python = ">=3.11"
# dependencies = ["mapbox-vector-tile>=2", "shapely>=2"]
# ///
"""Build data/{city}-layers.json from OpenFreeMap z12 tiles: uv run tools/layers.py [city ...]"""
import gzip
import json
import math
import sys
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

import mapbox_vector_tile
import shapely
from shapely.geometry import MultiLineString, box, shape
from shapely.ops import linemerge, unary_union

DATA = Path(__file__).resolve().parent.parent / "data"
Z = 12
CREDIT = "© OpenStreetMap contributors · © OpenMapTiles · OpenFreeMap"
# west, south, east, north: fallback extent (used when data/{city}.json is absent) and city centre
CITIES = {
    "geneva": ((6.039, 46.130, 6.249, 46.275), (6.144, 46.2025)),
    "paris": ((2.22, 48.787, 2.48, 48.929), (2.344, 48.858)),
    "madrid": ((-3.90, 40.30, -3.51, 40.65), (-3.703, 40.417)),
    "barcelona": ((2.029, 41.295, 2.293, 41.493), (2.161, 41.394)),
    "berlin": ((13.08, 52.33, 13.77, 52.68), (13.400, 52.517)),
    "amsterdam": ((4.72, 52.27, 5.11, 52.44), (4.897, 52.373)),
    "london": ((-0.52, 51.28, 0.34, 51.70), (-0.118, 51.508)),
    "newyork": ((-74.27, 40.49, -73.69, 40.92), (-73.975, 40.750)),
}


def get(url):
    req = urllib.request.Request(url, headers={"User-Agent": "paper-neighborhoods/1.0"})
    with urllib.request.urlopen(req, timeout=60) as r:
        body = r.read()
    return gzip.decompress(body) if body[:2] == b"\x1f\x8b" else body


def tile_of(lon, lat):
    n = 2**Z
    return int((lon + 180) / 360 * n), int((1 - math.asinh(math.tan(math.radians(lat))) / math.pi) / 2 * n)


def lonlat(x, y):
    """Fractional tile coordinates to WGS84."""
    n = 2**Z
    return x / n * 360 - 180, math.degrees(math.atan(math.sinh(math.pi * (1 - 2 * y / n))))


def fetch(template, x, y):
    """Return (kind, geometry) pairs of one tile, clipped to the tile and in WGS84."""
    tile = mapbox_vector_tile.decode(get(template.format(z=Z, x=x, y=y)), default_options={"y_coord_down": True})
    out = []
    for name in ("water", "park", "landcover", "transportation"):
        layer = tile.get(name)
        if not layer:
            continue
        extent = layer["extent"]
        for f in layer["features"]:
            p = f["properties"]
            cls = p.get("class")
            tunnel = p.get("brunnel") == "tunnel"
            if name == "water" and not p.get("intermittent") and not tunnel and cls != "swimming_pool":
                kind, dim = "water", 2
            elif name == "park" or name == "landcover" and (cls == "wood" or p.get("subclass") in ("park", "garden")):
                kind, dim = "parks", 2
            elif name == "transportation" and not tunnel and cls in ("motorway", "trunk", "primary", "secondary"):
                kind, dim = ("minor" if cls == "secondary" else "roads"), 1
            else:
                continue
            g = shape(f["geometry"])
            if g.geom_type == "Point" or shapely.get_dimensions(g) != dim:
                continue
            g = shapely.clip_by_rect(shapely.make_valid(g), 0, 0, extent, extent)
            for p in parts(shapely.make_valid(g), dim):
                out.append((kind, shapely.transform(p, lambda c: [lonlat(x + a / extent, y + b / extent) for a, b in c])))
    return out


def parts(g, dim):
    """Flatten to simple geometries of one dimension."""
    if hasattr(g, "geoms"):
        return [q for p in g.geoms for q in parts(p, dim)]
    return [g] if not g.is_empty and shapely.get_dimensions(g) == dim else []


def compact(g, dim, extent, centre):
    """Simplify (fine in the centre, coarse outside), drop specks, round to ~1 m."""
    out = []
    for zone, tol, min_area in ((centre, 0.00008, 4e-7), (extent.difference(centre), 0.00025, 2.5e-6)):
        if zone.is_empty:
            continue
        if dim == 1:
            clipped = linemerge([q for p in g.geoms for q in parts(p.intersection(zone), 1)])
        else:
            clipped = g.intersection(zone)
        for p in parts(clipped.simplify(tol), dim):
            if dim == 2 and p.area < min_area or dim == 1 and p.length < tol * 3:
                continue
            out += parts(shapely.set_precision(p, 1e-5), dim)
    return out


def serialise(g):
    def coords(ring):
        return [[round(x, 5), round(y, 5)] for x, y in ring.coords]

    return {
        "type": g.geom_type,
        "coordinates": [coords(g.exterior), *(coords(r) for r in g.interiors)] if g.geom_type == "Polygon" else coords(g),
    }


def build(city, template):
    bbox, (clon, clat) = CITIES[city]
    districts = DATA / f"{city}.json"
    if districts.exists():
        features = json.loads(districts.read_text())["features"]
        w, s, e, n = shapely.total_bounds([shape(f["geometry"]) for f in features])
        mx, my = (e - w) * 0.05, (n - s) * 0.05
        bbox = (min(bbox[0], w - mx), min(bbox[1], s - my), max(bbox[2], e + mx), max(bbox[3], n + my))
    extent = box(*bbox)
    centre = box(clon - 0.06, clat - 0.04, clon + 0.06, clat + 0.04).intersection(extent)

    x0, y0 = tile_of(bbox[0], bbox[3])
    x1, y1 = tile_of(bbox[2], bbox[1])
    tiles = [(x, y) for x in range(x0, x1 + 1) for y in range(y0, y1 + 1)]
    with ThreadPoolExecutor(8) as pool:
        found = [item for tile in pool.map(lambda t: fetch(template, *t), tiles) for item in tile]

    geoms = {k: unary_union([g for kind, g in found if kind == k]) for k in ("water", "parks")}
    for k in ("roads", "minor"):
        geoms[k] = MultiLineString([g for kind, g in found if kind == k])
    geoms["parks"] = geoms["parks"].difference(geoms["water"])  # protected areas can extend over the sea
    layers = {
        "water": compact(geoms["water"], 2, extent, centre),
        "parks": compact(geoms["parks"], 2, extent, centre),
        "roads": compact(geoms["roads"], 1, extent, centre) + compact(geoms["minor"], 1, centre, centre),
    }
    for name, items in layers.items():
        assert items and all(g.is_valid and not g.is_empty for g in items), f"{city}: bad {name}"

    path = DATA / f"{city}-layers.json"
    path.write_text(json.dumps(
        {**{k: [serialise(g) for g in v] for k, v in layers.items()},
         "credit": CREDIT, "source": "https://openfreemap.org/"},
        ensure_ascii=False, separators=(",", ":")))
    print(f"{city}: bbox={[round(v, 3) for v in bbox]} from={'districts' if districts.exists() else 'fallback'} "
          f"tiles={len(tiles)} " + " ".join(f"{k}={len(v)}" for k, v in layers.items())
          + f" {path.stat().st_size / 1024:.0f}KB")


if __name__ == "__main__":
    # self-check: tile maths round-trips
    assert lonlat(2048, 2048) == (0.0, 0.0) and tile_of(*lonlat(2116.5, 1459.5)) == (2116, 1459)
    DATA.mkdir(exist_ok=True)
    template = json.loads(get("https://tiles.openfreemap.org/planet"))["tiles"][0]
    for city in sys.argv[1:] or CITIES:
        build(city, template)
