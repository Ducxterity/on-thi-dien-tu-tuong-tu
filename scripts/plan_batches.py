import json, os

m = json.load(open(r'D:\dttt_work\preprocessed\manifest.json', encoding='utf-8'))
qpages = [x for x in m if not x.get('duplicate_of') and 'Theory' not in str(x.get('questions', ''))]
for p in qpages:
    p['gridded_path'] = os.path.join(
        r'D:\on-thi-dien-tu-tuong-tu\scripts\gridded',
        f"ch{p['chapter']}",
        os.path.basename(p['upright_path'])
    )

ch_pages = {}
for p in qpages:
    ch_pages.setdefault(p['chapter'], []).append(p)

specs = [
    ('b1_ch01a', ch_pages['01'][0:21], '1.1 to 1.166 (inclusive; page index 20 is overlap only to finish 1.166)'),
    ('b2_ch01b', ch_pages['01'][20:41], '1.167 to 1.271 (inclusive; skip 1.166 on first page; last page is overlap only to finish 1.271)'),
    ('b3_ch01c', ch_pages['01'][40:60], '1.272 to 1.335 (inclusive; skip 1.271 on first page)'),
    ('b4_ch02', ch_pages['02'], '2.1 to 2.90 (all 90 questions)'),
    ('b5_ch03', ch_pages['03'], '3.1 to 3.89 (all 89 questions)'),
    ('b6_ch04_06_08', ch_pages['04'] + ch_pages['06'] + ch_pages['08'], 'Ch4: 4.1 to 4.51 incl. 4.3 (1) & 4.3 (2) [52 Qs]; Ch6: 6.1 to 6.18 [18 Qs]; Ch8: 8.1 to 8.27 [27 Qs] -> total 97 Qs'),
    ('b7_ch05', ch_pages['05'], '5.1 to 5.80 incl. 5.76 (1) & 5.76 (2) (all 81 questions)'),
    ('b8_ch07_10', ch_pages['07'] + ch_pages['10'], 'Ch7: 7.1 to 7.40 [40 Qs]; Ch10: 10.1 to 10.35 [35 Qs] -> total 75 Qs'),
]

os.makedirs(r'D:\on-thi-dien-tu-tuong-tu\scripts\batches', exist_ok=True)
for name, pages, scope in specs:
    out = r'D:\on-thi-dien-tu-tuong-tu\scripts\batches\\' + name + '.json'
    payload = {'batch': name, 'scope': scope, 'pages': pages}
    json.dump(payload, open(out, 'w', encoding='utf-8'), ensure_ascii=False, indent=2)
    print(f'{name:16s}: {len(pages):2d} pages | {scope}')
