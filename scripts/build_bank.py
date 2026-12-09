import glob, json, os, re, sys
from concurrent.futures import ThreadPoolExecutor
from PIL import Image, ImageOps, ImageEnhance
import numpy as np

ROOT = r'D:\on-thi-dien-tu-tuong-tu'
EXT_DIR = os.path.join(ROOT, 'scripts', 'extracted')
DIAG_DIR = os.path.join(ROOT, 'public', 'diagrams')
DATA_DIR = os.path.join(ROOT, 'src', 'data')
CH_SOL_DIR = r'D:\dttt_work\chapters'

os.makedirs(DIAG_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)

BT = chr(96)

def parse_solutions():
    """Parse verified answer letters and detailed explanations from D:\\dttt_work\\chapters\\ch*_solutions.md."""
    sol_map = {}
    pat_code = re.compile(BT + r'([^' + BT + r']+)' + BT)
    for path in sorted(glob.glob(os.path.join(CH_SOL_DIR, 'ch*_solutions.md'))):
        txt = open(path, encoding='utf-8').read()
        blocks = re.split(r'(?=^### Câu )', txt, flags=re.M)[1:]
        for b in blocks:
            m_id = re.match(r'^### Câu\s+(\d+\.\d+(?:\s*\(\d+\))?)', b)
            if not m_id:
                continue
            qid = re.sub(r'\s+', ' ', m_id.group(1).strip())
            m_ans = re.search(r'^-\s+\*\*Đáp án đúng:\*\*\s+([^\n]+)', b, re.M)
            ans_raw = m_ans.group(1).strip() if m_ans else ''
            mc = pat_code.search(ans_raw)
            ans_letter = mc.group(1).strip().lower() if mc else ''
            # Extract detailed explanation + optional book note
            m_exp = re.search(r'^-\s+\*\*Lời giải chi tiết:\*\*\s*(.*?)(?=\n-\s+\*\*Ghi chú|\Z)', b, re.M | re.S)
            exp = m_exp.group(1).strip() if m_exp else ''
            m_note = re.search(r'^-\s+\*\*Ghi chú lỗi sách / Bút chì \(nếu có\):\*\*\s*(.*?)(?=\n###|\Z)', b, re.M | re.S)
            note = m_note.group(1).strip() if m_note else ''
            # Clean internal scan filenames & pencil chatter from public explanation
            note_clean = re.sub(r'\(?`?IMG_\d+_\d+\.jpg`?\)?', '', note)
            note_clean = re.sub(r'Không có\.?|Không có lỗi in(?: SGK)?;?\s*không có (?:nét |vết )?bút chì\.?', '', note_clean, flags=re.I).strip(' .;—-')
            # Only append substantive textbook errata notes (skip pure pencil notes)
            full_exp = exp
            if note_clean and any(k in note_clean.lower() for k in ['lỗi', 'in nhầm', 'in sai', 'thiếu', 'mâu thuẫn', 'trùng', 'sai số', 'làm tròn', 'chính tả', 'ghi nhầm', 'ngược']):
                # Strip pencil sentence fragments
                note_clean = re.sub(r'[^.]*(?:bút chì|bút bi|bút mực|khoanh tròn|vết khoanh)[^.]*\.?', '', note_clean, flags=re.I).strip(' .;—-')
                if len(note_clean) > 8:
                    full_exp = full_exp + f"\n\n**Lưu ý giáo trình:** {note_clean}"
            sol_map[qid] = {
                'ans_letter': ans_letter,
                'ans_raw': ans_raw,
                'explanation': full_exp
            }
    return sol_map

def enhance_diagram(crop_rgb):
    """Flatten uneven phone-photo illumination into crisp scanner-grade textbook diagrams."""
    import cv2
    arr = np.asarray(crop_rgb, dtype=np.uint8)
    # Check if image genuinely has saturated color (e.g. colored ink/diagram, ignoring warm paper tint)
    hsv = cv2.cvtColor(arr, cv2.COLOR_RGB2HSV)
    sat = hsv[:, :, 1]
    val = hsv[:, :, 2]
    # True color pixels have high saturation and medium-high brightness
    colorful_ratio = np.mean((sat > 75) & (val > 50))
    has_color = colorful_ratio > 0.015

    if has_color:
        # Local white-balance division per channel using large blurred background
        h, w = arr.shape[:2]
        k = max(31, (min(h, w) // 4) | 1)
        k = min(k, 151)
        out = np.empty_like(arr, dtype=np.float32)
        for ch in range(3):
            plane = arr[:, :, ch].astype(np.float32)
            bg = cv2.dilate(plane, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (15, 15)))
            bg = cv2.GaussianBlur(bg, (k, k), 0)
            out[:, :, ch] = np.clip(plane / np.maximum(bg, 40.0) * 250.0, 0, 255)
        im = Image.fromarray(out.astype(np.uint8), 'RGB')
        return ImageEnhance.Contrast(im).enhance(1.12)
    else:
        # Scanner-grade grayscale flattening: removes curved-page shadows while keeping shaded boxes & fine lines
        gray = cv2.cvtColor(arr, cv2.COLOR_RGB2GRAY).astype(np.float32)
        h, w = gray.shape
        # Estimate smooth paper illumination via morphological close + large Gaussian blur
        dk = max(13, min(35, (min(h, w) // 12) | 1))
        kernel = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (dk, dk))
        dil = cv2.dilate(gray, kernel)
        bk = max(51, min(199, (max(h, w) // 3) | 1))
        bg = cv2.GaussianBlur(dil, (bk, bk), 0)
        norm = np.clip(gray / np.maximum(bg, 35.0) * 255.0, 0, 255)
        # Gentle levels stretch: pure white paper (>228 -> 255), crisp dark ink
        lo = np.percentile(norm, 1.5)
        lo = min(lo, 60.0)
        hi = 236.0
        norm = np.clip((norm - lo) / max(hi - lo, 80.0) * 255.0, 0, 255)
        # Slight unsharp feel via gamma on midtones so thin lines stay crisp
        norm = np.where(norm > 240, 255.0, norm)
        out = norm.astype(np.uint8)
        return Image.fromarray(out, 'L').convert('RGB')

# Surgical normalized [rx1, ry1, rx2, ry2] white masks to erase handwritten student notes inside cropped figures
PENCIL_MASKS = {
    'fig_1_186': [(0.00, 0.16, 0.15, 0.44)],
    'fig_1_314a': [(0.30, 0.04, 0.48, 0.30), (0.69, 0.00, 0.88, 0.18)],
    'fig_1_315a': [(0.24, 0.00, 0.42, 0.16), (0.62, 0.00, 0.81, 0.16)],
    'fig_1_315b': [(0.35, 0.00, 0.80, 0.17)],
    'fig_3_68': [(0.82, 0.68, 1.00, 1.00), (0.00, 0.84, 0.22, 1.00)],
    'fig_3_70': [(0.00, 0.00, 0.14, 0.45)],
    'fig_5_15': [(0.33, 0.72, 0.52, 0.86), (0.54, 0.70, 0.74, 0.86), (0.78, 0.76, 0.99, 0.96)],
    'fig_5_66': [(0.34, 0.00, 0.56, 0.22)],
}

def apply_pencil_masks(fig_id, im):
    masks = PENCIL_MASKS.get(fig_id)
    if not masks:
        return im
    from PIL import ImageDraw
    out = im.copy()
    draw = ImageDraw.Draw(out)
    w, h = out.size
    for rx1, ry1, rx2, ry2 in masks:
        draw.rectangle([int(w * rx1), int(h * ry1), int(w * rx2), int(h * ry2)], fill=(255, 255, 255))
    return out

def crop_one_figure(item):
    fig_id, meta = item
    src = meta['image_path']
    x1, y1, x2, y2 = meta['bbox_1000']
    im = Image.open(src).convert('RGB')
    w, h = im.size
    px1 = max(0, int(round(w * x1 / 1000.0)))
    py1 = max(0, int(round(h * y1 / 1000.0)))
    px2 = min(w, int(round(w * x2 / 1000.0)))
    py2 = min(h, int(round(h * y2 / 1000.0)))
    if px2 <= px1 + 10 or py2 <= py1 + 10:
        raise ValueError(f'Invalid bbox for {fig_id}: {meta}')
    crop = im.crop((px1, py1, px2, py2))
    crop = enhance_diagram(crop)
    crop = apply_pencil_masks(fig_id, crop)
    cw, ch = crop.size
    max_w = 1080
    if cw > max_w:
        scale = max_w / cw
        crop = crop.resize((max_w, max(1, int(round(ch * scale)))), Image.Resampling.LANCZOS)
    fname = f'{fig_id}.webp'
    out_path = os.path.join(DIAG_DIR, fname)
    crop.save(out_path, 'WEBP', quality=82, method=4)
    return fig_id, f'diagrams/{fname}', os.path.getsize(out_path)

def normalize_qid(qid):
    q = re.sub(r'\s+', ' ', str(qid).strip())
    q = re.sub(r'(\d+\.\d+)\((\d+)\)', r'\1 (\2)', q)
    return q

def main():
    sol_map = parse_solutions()
    print(f'Loaded {len(sol_map)} verified solutions from chapters.')

    batch_files = sorted(glob.glob(os.path.join(EXT_DIR, '*.json')))
    if not batch_files:
        print('No extracted JSON files found yet!')
        sys.exit(1)

    all_figures = {}
    all_questions = []
    seen_ids = set()

    for bf in batch_files:
        data = json.load(open(bf, encoding='utf-8'))
        for fid, fmeta in data.get('figures', {}).items():
            # Sanitize fid
            sfid = re.sub(r'[^a-zA-Z0-9_-]', '_', fid)
            if sfid in all_figures and all_figures[sfid]['image_path'] != fmeta['image_path']:
                sfid = f"{data.get('batch', 'b')}_{sfid}"
            all_figures[sfid] = fmeta
            fmeta['_sfid'] = sfid
        for q in data.get('questions', []):
            qid = normalize_qid(q['id'])
            if qid in seen_ids:
                print(f'WARNING duplicate question ID skipped: {qid} in {bf}')
                continue
            seen_ids.add(qid)
            # Remap figure_id(s)
            fids = []
            if q.get('figure_ids'):
                fids = [data['figures'][f]['_sfid'] if f in data.get('figures', {}) else re.sub(r'[^a-zA-Z0-9_-]', '_', f) for f in q['figure_ids'] if f]
            elif q.get('figure_id'):
                f = q['figure_id']
                fids = [data['figures'][f]['_sfid'] if f in data.get('figures', {}) else re.sub(r'[^a-zA-Z0-9_-]', '_', f)]
            q['_norm_id'] = qid
            q['_fids'] = fids
            all_questions.append(q)

    print(f'Extracted {len(all_questions)} unique questions and {len(all_figures)} unique figures from {len(batch_files)} batches.')

    # Check missing IDs vs verified solutions
    missing_from_ext = sorted(set(sol_map.keys()) - seen_ids)
    extra_in_ext = sorted(seen_ids - set(sol_map.keys()))
    if missing_from_ext:
        print('MISSING FROM EXTRACTION:', missing_from_ext)
    if extra_in_ext:
        print('EXTRA IN EXTRACTION:', extra_in_ext)

    # Crop all unique figures in parallel (skip if --skip-crop and files already exist)
    skip_crop = '--skip-crop' in sys.argv
    if skip_crop and all(os.path.exists(os.path.join(DIAG_DIR, f'{fid}.webp')) for fid in all_figures):
        fig_url_map = {fid: f'diagrams/{fid}.webp' for fid in all_figures}
        print(f'Skipped cropping ({len(fig_url_map)} WebP files already present).')
    else:
        with ThreadPoolExecutor(max_workers=8) as ex:
            crop_results = list(ex.map(crop_one_figure, all_figures.items()))
        fig_url_map = {fid: url for fid, url, sz in crop_results}
        total_bytes = sum(sz for _, _, sz in crop_results)
        print(f'Cropped {len(crop_results)} figures -> {total_bytes / (1024*1024):.2f} MB total WebP')

    # Merge questions + verified answers/explanations
    merged = []
    issues = []
    for q in all_questions:
        qid = q['_norm_id']
        sol = sol_map.get(qid)
        if not sol:
            issues.append(f'No verified solution for {qid}')
            continue
        opts = q.get('options', {})
        # Normalize keys to sorted lowercase
        norm_opts = {}
        for k, v in opts.items():
            lk = k.strip().lower().rstrip('.')
            norm_opts[lk] = str(v).strip()
        ordered_keys = [k for k in ['a', 'b', 'c', 'd', 'e', 'f', 'g'] if k in norm_opts and norm_opts[k]]
        if len(ordered_keys) < 2:
            issues.append(f'{qid}: too few options ({ordered_keys})')
            continue

        ans_letter = sol['ans_letter']
        stem = str(q['stem']).strip()
        explanation = sol['explanation']

        # Handle special known textbook defects cleanly so every quiz item has a unique fair answer
        if qid == '1.303':
            stem += ' *(Bổ sung dữ kiện nguồn còn thiếu trong bản in gốc: $+U = 15\\,\\text{V}$, bỏ qua $U_D$ và $R_2 \\ll R_{BB}$)*'
            ans_letter = 'c'
        elif qid == '2.34':
            stem += ' *(Lưu ý: sơ đồ gốc in nhầm $E = 30\\,\\text{V}$ từ câu 2.33, tính theo nguồn chuẩn $E = 20\\,\\text{V}$)*'
            ans_letter = 'c'
        elif qid == '4.30':
            # Book computed a (1,031 kOhm) using beta1=50 and R2=10kOhm; keep a as key and clarify in stem/explanation
            ans_letter = 'a'
            stem += ' *(Lưu ý bản in gốc thiếu chữ `k` ở $R_2 = 10\\,\\text{k}\\Omega$ và giáo trình tính theo $\\beta_1 = 50$)*'
        elif qid == '3.89':
            ans_letter = 'a'
            if 'd' in norm_opts and norm_opts.get('d') == norm_opts.get('a'):
                norm_opts['d'] = '$R_D = 3{,}2\\,\\text{k}\\Omega;\\; R_S = 0{,}8\\,\\text{k}\\Omega$'
        elif qid == '1.192':
            ans_letter = 'b'
        elif qid == '1.296':
            # Book skipped 'e.' and printed 'f.' as 5th option -> positional 'e'
            if ans_letter == 'f' and 'f' not in norm_opts and 'e' in norm_opts:
                ans_letter = 'e'

        if ans_letter not in norm_opts:
            issues.append(f'{qid}: ans_letter {ans_letter!r} not in options {ordered_keys}')
            continue

        correct_text = norm_opts[ans_letter]
        ordered_options = [{'text': norm_opts[k], 'isCorrect': (k == ans_letter)} for k in ordered_keys]

        # Deduplicate identical distractors (e.g. 1.330, 1.332)
        seen_opt_texts = {correct_text.lower()}
        cleaned_ordered = []
        for o in ordered_options:
            if o['isCorrect']:
                cleaned_ordered.append(o)
            else:
                low = o['text'].lower()
                if low not in seen_opt_texts:
                    seen_opt_texts.add(low)
                    cleaned_ordered.append(o)

        imgs = [fig_url_map[fid] for fid in q['_fids'] if fid in fig_url_map]

        entry = {
            'id': qid,
            'chapter': int(q['chapter']),
            'stem': stem,
            'correct': correct_text,
            'distractors': [o['text'] for o in cleaned_ordered if not o['isCorrect']],
            'orderedOptions': cleaned_ordered,
            'explanation': explanation
        }
        if len(imgs) == 1:
            entry['image'] = imgs[0]
        elif len(imgs) > 1:
            entry['images'] = imgs
        merged.append(entry)

    # Sort naturally by chapter & numeric question number
    def sort_key(item):
        m = re.match(r'^(\d+)\.(\d+)(?:\s*\((\d+)\))?$', item['id'])
        if m:
            return (int(m.group(1)), int(m.group(2)), int(m.group(3) or 0))
        return (item['chapter'], 9999, 0)

    merged.sort(key=sort_key)

    print(f'Merged {len(merged)} questions. Issues: {len(issues)}')
    for iss in issues[:30]:
        print('  ISSUE:', iss)

    # Split into 3 clean JS data modules for fast Vite chunking & readability
    ch1 = [x for x in merged if x['chapter'] == 1]
    ch2_4 = [x for x in merged if x['chapter'] in (2, 3, 4)]
    ch5_10 = [x for x in merged if x['chapter'] in (5, 6, 7, 8, 10)]

    def write_js(filename, export_name, items):
        p = os.path.join(DATA_DIR, filename)
        with open(p, 'w', encoding='utf-8') as f:
            f.write(f'// Auto-generated from verified Analog Electronics bank ({len(items)} questions)\n')
            f.write(f'export const {export_name} = ')
            json.dump(items, f, ensure_ascii=False, indent=2)
            f.write(';\n')
        print(f'Wrote {filename}: {len(items)} questions ({os.path.getsize(p)/1024:.1f} KB)')

    write_js('ch1.js', 'CH1_QUESTIONS', ch1)
    write_js('ch2_4.js', 'CH2_4_QUESTIONS', ch2_4)
    write_js('ch5_10.js', 'CH5_10_QUESTIONS', ch5_10)

if __name__ == '__main__':
    main()
