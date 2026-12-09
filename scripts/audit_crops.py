import glob, json, math, os, sys
from PIL import Image, ImageDraw, ImageFont
from build_bank import enhance_diagram

ROOT = r'D:\on-thi-dien-tu-tuong-tu'
EXT_DIR = os.path.join(ROOT, 'scripts', 'extracted')
SHEET_DIR = os.path.join(ROOT, 'scripts', 'sheets')
os.makedirs(SHEET_DIR, exist_ok=True)

try:
    font = ImageFont.truetype(r'C:\Windows\Fonts\arialbd.ttf', 18)
except Exception:
    font = ImageFont.load_default()

def make_sheets(batch_name=None):
    files = [os.path.join(EXT_DIR, f'{batch_name}.json')] if batch_name else sorted(glob.glob(os.path.join(EXT_DIR, '*.json')))
    figs = []
    for bf in files:
        if not os.path.exists(bf):
            continue
        data = json.load(open(bf, encoding='utf-8'))
        for fid, meta in data.get('figures', {}).items():
            figs.append((fid, meta))
    print(f'Rendering contact sheets for {len(figs)} figures...')
    cols, rows = 4, 4
    per_sheet = cols * rows
    cell_w, cell_h = 420, 260
    sheets = []
    for s_idx in range(math.ceil(len(figs) / per_sheet)):
        chunk = figs[s_idx * per_sheet : (s_idx + 1) * per_sheet]
        canvas = Image.new('RGB', (cols * cell_w, rows * cell_h), (240, 244, 248))
        draw = ImageDraw.Draw(canvas)
        for idx, (fid, meta) in enumerate(chunk):
            r, c = divmod(idx, cols)
            x0, y0 = c * cell_w, r * cell_h
            im = Image.open(meta['image_path']).convert('RGB')
            w, h = im.size
            x1, y1, x2, y2 = meta['bbox_1000']
            crop = im.crop((int(w*x1/1000), int(h*y1/1000), int(w*x2/1000), int(h*y2/1000)))
            crop = enhance_diagram(crop)
            # Fit inside cell with top label bar
            cw, ch = crop.size
            max_w, max_h = cell_w - 16, cell_h - 36
            sc = min(max_w / max(1, cw), max_h / max(1, ch), 1.0)
            crop = crop.resize((max(1, int(cw * sc)), max(1, int(ch * sc))), Image.Resampling.LANCZOS)
            draw.rectangle([x0 + 2, y0 + 2, x0 + cell_w - 3, y0 + cell_h - 3], fill=(255, 255, 255), outline=(180, 195, 205), width=2)
            draw.rectangle([x0 + 2, y0 + 2, x0 + cell_w - 3, y0 + 26], fill=(235, 245, 242))
            tag = f"{fid} {'[PENCIL]' if meta.get('has_pencil') else ''}"
            draw.text((x0 + 8, y0 + 4), tag, fill=(180, 20, 20) if meta.get('has_pencil') else (10, 90, 70), font=font)
            px = x0 + (cell_w - crop.width) // 2
            py = y0 + 28 + (cell_h - 32 - crop.height) // 2
            canvas.paste(crop, (px, py))
        tag_name = batch_name or 'all'
        out = os.path.join(SHEET_DIR, f'{tag_name}_sheet_{s_idx+1:02d}.jpg')
        canvas.save(out, quality=85)
        sheets.append(out)
    print('Saved sheets:', sheets)

if __name__ == '__main__':
    make_sheets(sys.argv[1] if len(sys.argv) > 1 else None)
