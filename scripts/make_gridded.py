import json, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageDraw, ImageFont

BATCH_DIR = r'D:\on-thi-dien-tu-tuong-tu\scripts\batches'
OUT_DIR = r'D:\on-thi-dien-tu-tuong-tu\scripts\gridded'
os.makedirs(OUT_DIR, exist_ok=True)

m = json.load(open(r'D:\dttt_work\preprocessed\manifest.json', encoding='utf-8'))
qpages = [x for x in m if not x.get('duplicate_of') and 'Theory' not in str(x.get('questions', ''))]

try:
    font = ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', 20)
except Exception:
    font = ImageFont.load_default()

def process_one(item):
    src = item['upright_path']
    ch = item['chapter']
    base = os.path.basename(src)
    dst_dir = os.path.join(OUT_DIR, f'ch{ch}')
    os.makedirs(dst_dir, exist_ok=True)
    dst = os.path.join(dst_dir, base)
    im = Image.open(src).convert('RGB')
    w, h = im.size
    max_side = 1600
    scale = min(1.0, max_side / max(w, h))
    nw, nh = int(round(w * scale)), int(round(h * scale))
    im = im.resize((nw, nh), Image.Resampling.LANCZOS)

    overlay = Image.new('RGBA', (nw, nh), (0, 0, 0, 0))
    draw = ImageDraw.Draw(overlay)

    # Grid every 50 units (0..1000)
    for v in range(50, 1000, 50):
        x = int(round(nw * v / 1000.0))
        y = int(round(nh * v / 1000.0))
        is_major = (v % 100 == 0)
        color = (0, 140, 255, 115) if is_major else (0, 180, 220, 55)
        width = 2 if is_major else 1
        draw.line([(x, 0), (x, nh)], fill=color, width=width)
        draw.line([(0, y), (nw, y)], fill=color, width=width)
        if is_major:
            lbl = str(v)
            # Top & bottom X labels
            draw.rectangle([x - 18, 2, x + 22, 24], fill=(255, 255, 255, 215))
            draw.text((x - 15, 3), lbl, fill=(210, 0, 0, 255), font=font)
            draw.rectangle([x - 18, nh - 26, x + 22, nh - 4], fill=(255, 255, 255, 215))
            draw.text((x - 15, nh - 25), lbl, fill=(210, 0, 0, 255), font=font)
            # Left & right Y labels
            draw.rectangle([2, y - 12, 42, y + 12], fill=(255, 255, 255, 215))
            draw.text((4, y - 11), lbl, fill=(0, 70, 220, 255), font=font)
            draw.rectangle([nw - 44, y - 12, nw - 4, y + 12], fill=(255, 255, 255, 215))
            draw.text((nw - 42, y - 11), lbl, fill=(0, 70, 220, 255), font=font)

    out = Image.alpha_composite(im.convert('RGBA'), overlay).convert('RGB')
    out.save(dst, quality=85)
    return dst

with ThreadPoolExecutor(max_workers=8) as ex:
    res = list(ex.map(process_one, qpages))
print('Generated gridded images:', len(res))
