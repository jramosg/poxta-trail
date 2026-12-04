#!/usr/bin/env python3
import argparse
import json
import math
import shutil
import subprocess
import xml.etree.ElementTree as ET
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parents[1]
RESOURCES = ROOT / 'resources' / 'diseinuak'

PUBLIC = ROOT / 'public'
ASSETS = ROOT / 'src' / 'assets'
BRAND_DIR = ASSETS / 'brand'
SPONSORS_DIR = ASSETS / 'sponsors'
MEDIA_DIR = ASSETS / 'media'
OG_IMAGE = PUBLIC / 'media' / 'og-image.jpg'
TRACK_DIR = PUBLIC / 'track'
DATA_DIR = ROOT / 'src' / 'data'

for d in (BRAND_DIR, SPONSORS_DIR, MEDIA_DIR, OG_IMAGE.parent, TRACK_DIR, DATA_DIR):
    d.mkdir(parents=True, exist_ok=True)


def haversine_m(lat1, lon1, lat2, lon2):
    r = 6371000.0
    p1, p2 = math.radians(lat1), math.radians(lat2)
    dp = math.radians(lat2 - lat1)
    dl = math.radians(lon2 - lon1)
    a = math.sin(dp / 2) ** 2 + math.cos(p1) * math.cos(p2) * math.sin(dl / 2) ** 2
    return 2 * r * math.atan2(math.sqrt(a), math.sqrt(1 - a))


def process_gpx(gpx_src: Path):
    shutil.copy2(gpx_src, TRACK_DIR / 'poxta-trail.gpx')
    tree = ET.parse(gpx_src)
    ns = {'g': 'http://www.topografix.com/GPX/1/1'}
    raw = []
    for p in tree.findall('.//g:trkpt', ns):
        lat = float(p.attrib['lat'])
        lon = float(p.attrib['lon'])
        ele = float(p.find('g:ele', ns).text)
        raw.append((lat, lon, ele))

    pts = []
    cum_km = 0.0
    for i, (lat, lon, ele) in enumerate(raw):
        if i > 0:
            cum_km += haversine_m(raw[i - 1][0], raw[i - 1][1], lat, lon) / 1000.0
        pts.append([lat, lon, ele, cum_km])

    # Smoothed grade (%) over a +-2 point window
    n = len(pts)
    enriched = []
    for i in range(n):
        i0 = max(0, i - 2)
        i1 = min(n - 1, i + 2)
        dd_m = (pts[i1][3] - pts[i0][3]) * 1000.0
        de_m = pts[i1][2] - pts[i0][2]
        grade = (de_m / dd_m * 100.0) if dd_m > 5.0 else 0.0
        grade = max(-45.0, min(45.0, grade))
        enriched.append([
            round(pts[i][0], 6),
            round(pts[i][1], 6),
            round(pts[i][2], 1),
            round(pts[i][3], 3),
            round(grade, 1),
        ])

    # Elevation SVG (1000 x 260)
    eles = [p[2] for p in enriched]
    min_ele = min(eles)
    max_ele = max(eles)
    total_km = enriched[-1][3]

    svg_w, svg_h = 1000.0, 260.0
    pad_top, pad_bot = 26.0, 22.0
    usable_h = svg_h - pad_top - pad_bot

    def ele_xy(p):
        x = (p[3] / total_km) * svg_w
        norm = (p[2] - min_ele) / (max_ele - min_ele)
        y = svg_h - pad_bot - norm * usable_h
        return round(x, 1), round(y, 1)

    ele_coords = [ele_xy(p) for p in enriched]
    ele_line = 'M ' + ' L '.join(f'{x} {y}' for x, y in ele_coords)
    ele_area = f'{ele_line} L {svg_w:.0f} {svg_h:.0f} L 0 {svg_h:.0f} Z'

    # 2D Map Preview SVG (800 x 500)
    lats = [p[0] for p in enriched]
    lons = [p[1] for p in enriched]
    min_lat, max_lat = min(lats), max(lats)
    min_lon, max_lon = min(lons), max(lons)
    mid_lat_cos = math.cos(math.radians((min_lat + max_lat) / 2.0))

    span_x = (max_lon - min_lon) * mid_lat_cos
    span_y = max_lat - min_lat
    map_w, map_h, pad = 800.0, 500.0, 56.0
    scale = min((map_w - 2 * pad) / span_x, (map_h - 2 * pad) / span_y)
    off_x = (map_w - span_x * scale) / 2.0
    off_y = (map_h - span_y * scale) / 2.0

    def map_xy(lat, lon):
        x = off_x + (lon - min_lon) * mid_lat_cos * scale
        y = map_h - (off_y + (lat - min_lat) * scale)
        return round(x, 1), round(y, 1)

    map_coords = [map_xy(p[0], p[1]) for p in enriched]
    map_line = 'M ' + ' L '.join(f'{x} {y}' for x, y in map_coords)

    # Key waypoints
    max_idx = max(range(n), key=lambda idx: enriched[idx][2])
    # Second ridge peak (Pardaki / Pozontarri) between index 120 and 165
    pardaki_idx = max(range(120, 165), key=lambda idx: enriched[idx][2])

    waypoint_defs = [
        ('besabi', 0, 'Besabi (Irteera)', 'Besabi (Salida)'),
        ('pardiola', 20, 'Pardiola Erreka', 'Pardiola Erreka'),
        ('onddi', max_idx, 'Onddi · Zorrozarri', 'Onddi · Zorrozarri'),
        ('mulisko', 91, 'Mulisko Gaina', 'Mulisko Gaina'),
        ('pardaki', pardaki_idx, 'Pardaki Lepoa', 'Collado de Pardaki'),
        ('xoxoka', n - 1, 'Xoxoka (Helmuga)', 'Xoxoka (Meta)'),
    ]

    waypoints = []
    for wid, idx, name_eu, name_es in waypoint_defs:
        p = enriched[idx]
        ex, ey = ele_coords[idx]
        mx, my = map_xy(p[0], p[1])
        waypoints.append({
            'id': wid,
            'index': idx,
            'nameEu': name_eu,
            'nameEs': name_es,
            'lat': p[0],
            'lon': p[1],
            'ele': p[2],
            'distKm': p[3],
            'eleX': ex,
            'eleY': ey,
            'mapX': mx,
            'mapY': my,
        })

    data = {
        'stats': {
            'distanceKm': 7.9,
            'nominalKm': 8,
            'elevationGainM': 318,
            'elevationLossM': 378,
            'maxElevationM': 543,
            'minElevationM': 236,
            'trailRank': 24,
            'pointCount': n,
        },
        'bounds': {
            'minLat': min_lat,
            'maxLat': max_lat,
            'minLon': min_lon,
            'maxLon': max_lon,
        },
        'svg': {
            'eleViewBox': '0 0 1000 260',
            'eleLine': ele_line,
            'eleArea': ele_area,
            'elePoints': ele_coords,
            'mapViewBox': '0 0 800 500',
            'mapLine': map_line,
            'mapPoints': map_coords,
        },
        'waypoints': waypoints,
        'points': enriched,
    }

    (DATA_DIR / 'track.json').write_text(json.dumps(data, separators=(',', ':')), encoding='utf-8')
    print(f'Wrote track.json ({len(enriched)} points, pardaki_idx={pardaki_idx} ele={enriched[pardaki_idx][2]}m)')


def remove_bg_colorkey(src_path: Path, bg_rgb: tuple[int, int, int], d_min: float, d_max: float, out_webp: Path, max_w: int = 800, pad: int = 16):
    im = Image.open(src_path).convert('RGBA')
    w, h = im.size
    pixels = im.load()
    br, bg, bb = bg_rgb

    min_x, min_y, max_x, max_y = w, h, -1, -1
    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            dist = math.sqrt((r - br) ** 2 + (g - bg) ** 2 + (b - bb) ** 2)
            if dist <= d_min:
                pixels[x, y] = (0, 0, 0, 0)
            else:
                if dist < d_max:
                    alpha = (dist - d_min) / (d_max - d_min)
                    # Un-premultiply background color from anti-aliased edge
                    nr = max(0, min(255, int((r - (1.0 - alpha) * br) / alpha)))
                    ng = max(0, min(255, int((g - (1.0 - alpha) * bg) / alpha)))
                    nb = max(0, min(255, int((b - (1.0 - alpha) * bb) / alpha)))
                    na = max(0, min(255, int(alpha * 255)))
                    pixels[x, y] = (nr, ng, nb, na)
                if pixels[x, y][3] > 8:
                    if x < min_x: min_x = x
                    if y < min_y: min_y = y
                    if x > max_x: max_x = x
                    if y > max_y: max_y = y

    if max_x >= min_x and max_y >= min_y:
        box = (max(0, min_x - pad), max(0, min_y - pad), min(w, max_x + pad + 1), min(h, max_y + pad + 1))
        im = im.crop(box)

    if im.width > max_w:
        nh = round(im.height * max_w / im.width)
        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)

    tmp_png = out_webp.with_suffix('.tmp.png')
    im.save(tmp_png, 'PNG')
    subprocess.run(['cwebp', '-q', '90', '-alpha_q', '100', str(tmp_png), '-o', str(out_webp)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tmp_png.unlink()
    print(f'Logo -> {out_webp.name} ({im.width}x{im.height}, {out_webp.stat().st_size // 1024} KB)')


def save_cropped_alpha(src_path: Path, out_webp: Path, max_w: int = 560, pad: int = 10):
    im = Image.open(src_path).convert('RGBA')
    bbox = im.getbbox()
    if bbox:
        w, h = im.size
        box = (max(0, bbox[0] - pad), max(0, bbox[1] - pad), min(w, bbox[2] + pad), min(h, bbox[3] + pad))
        im = im.crop(box)
    if im.width > max_w:
        nh = round(im.height * max_w / im.width)
        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)
    tmp_png = out_webp.with_suffix('.tmp.png')
    im.save(tmp_png, 'PNG')
    subprocess.run(['cwebp', '-q', '90', '-alpha_q', '100', str(tmp_png), '-o', str(out_webp)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tmp_png.unlink()
    print(f'Alpha asset -> {out_webp.name} ({im.width}x{im.height}, {out_webp.stat().st_size // 1024} KB)')


def save_media_webp(src_path: Path, out_webp: Path, max_w: int, quality: int = 82):
    im = Image.open(src_path).convert('RGB')
    if im.width > max_w:
        nh = round(im.height * max_w / im.width)
        im = im.resize((max_w, nh), Image.Resampling.LANCZOS)
    tmp_png = out_webp.with_suffix('.tmp.png')
    im.save(tmp_png, 'PNG')
    subprocess.run(['cwebp', '-q', str(quality), str(tmp_png), '-o', str(out_webp)], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    tmp_png.unlink()
    print(f'Media -> {out_webp.name} ({im.width}x{im.height}, {out_webp.stat().st_size // 1024} KB)')


def build_logos():
    # Logo 1: #2b415e bg -> cream + terracotta wordmark for dark/slate surfaces
    remove_bg_colorkey(RESOURCES / 'Logo 1.png', (43, 65, 94), 26, 68, BRAND_DIR / 'logo-on-dark.webp', max_w=760)
    # Logo 2: #d1541d bg -> cream + dark slate wordmark for terracotta/light surfaces
    remove_bg_colorkey(RESOURCES / 'Logo 2.webp', (209, 84, 29), 28, 72, BRAND_DIR / 'logo-on-terracotta.webp', max_w=760)
    # Logo 12: pure white bg -> black/dark silhouette (also great for clean light contrast)
    remove_bg_colorkey(RESOURCES / 'Logo 12.webp', (255, 255, 255), 24, 70, BRAND_DIR / 'logo-ink.webp', max_w=760)

    # Apple touch icon (180x180 centered on #2b415e)
    logo = Image.open(RESOURCES / 'Logo 1.png').convert('RGB')
    sq = Image.new('RGB', (512, 512), (43, 65, 94))
    logo_r = logo.resize((460, round(logo.height * 460 / logo.width)), Image.Resampling.LANCZOS)
    sq.paste(logo_r, ((512 - logo_r.width) // 2, (512 - logo_r.height) // 2))
    sq.resize((180, 180), Image.Resampling.LANCZOS).save(PUBLIC / 'apple-touch-icon.png', 'PNG')

    # Sponsors
    save_cropped_alpha(RESOURCES / 'Urnietako Udala logoak' / '01.- Logotipo DEFINITIVO-fondotransparente.png', SPONSORS_DIR / 'urnieta-udala.webp', max_w=480)
    remove_bg_colorkey(RESOURCES / 'HK10 logoak' / 'Logo_HotelK10.jpg', (255, 255, 255), 20, 62, SPONSORS_DIR / 'hk10.webp', max_w=420)
    remove_bg_colorkey(RESOURCES / 'London logoak' / 'IMG-20261203-WA0008.jpg', (249, 249, 249), 20, 58, SPONSORS_DIR / 'london-school.webp', max_w=440)


def build_media(wikiloc_img_src: Path):
    save_media_webp(RESOURCES / 'Kamixeta.png', MEDIA_DIR / 'kamixeta.webp', 880, 82)
    save_media_webp(RESOURCES / 'Medaia.png', MEDIA_DIR / 'medaia.webp', 880, 82)
    save_media_webp(RESOURCES / 'Arkua.webp', MEDIA_DIR / 'arkua.webp', 1000, 80)
    save_media_webp(RESOURCES / 'Banderiñak.webp', MEDIA_DIR / 'banderinak.webp', 820, 80)
    save_media_webp(RESOURCES / 'Zinta.png', MEDIA_DIR / 'zinta.webp', 960, 82)
    save_media_webp(RESOURCES / 'Kartelak.png', MEDIA_DIR / 'kartelak.webp', 1000, 82)
    save_media_webp(RESOURCES / 'Instagram 1.jpg', MEDIA_DIR / 'insta-1.webp', 720, 82)
    save_media_webp(RESOURCES / 'Instagram 2.jpg', MEDIA_DIR / 'insta-2.webp', 720, 82)
    save_media_webp(wikiloc_img_src, MEDIA_DIR / 'wikiloc-capture.webp', 1050, 84)

    # OG social image (1200x630)
    og_src = Image.open(RESOURCES / 'Logo 1.png').convert('RGB')
    og = Image.new('RGB', (1200, 630), (43, 65, 94))
    w_target = 880
    h_target = round(og_src.height * w_target / og_src.width)
    og_r = og_src.resize((w_target, h_target), Image.Resampling.LANCZOS)
    if h_target > 600:
        og_r = og_r.crop((0, (h_target - 600) // 2, w_target, (h_target + 600) // 2))
    og.paste(og_r, ((1200 - og_r.width) // 2, (630 - og_r.height) // 2))
    og.save(OG_IMAGE, 'JPEG', quality=86, optimize=True)
    print(f'OG -> {OG_IMAGE.name} ({OG_IMAGE.stat().st_size // 1024} KB)')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description='Prepare Poxta Trail assets.')
    parser.add_argument('--gpx', type=Path, required=True)
    parser.add_argument('--wikiloc-image', type=Path, required=True)
    args = parser.parse_args()

    process_gpx(args.gpx)
    build_logos()
    build_media(args.wikiloc_image)
