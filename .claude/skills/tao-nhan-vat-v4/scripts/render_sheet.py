"""Xuất bảng nhân vật style v4 (lật đật phẳng) ra PNG bằng chính engine/pegflat.js.

    python render_sheet.py chars.json -o sheet.png [--poses lantern,point,think] [--html]

chars.json: [{"name": "Tôi", "def": {...khai báo flatChar...}, "poses": ["lantern"]}, ...]
            hoặc một object đơn. "poses" từng vai là tuỳ chọn; --poses áp cho mọi vai.
Bảng gồm: dàn nhân vật đứng cạnh nhau, 6 biểu cảm chuẩn cho từng vai, và các động tác tay.
"""
import argparse, json, sys, tempfile
from pathlib import Path

# gốc dự án = thư mục cha gần nhất có engine/pegflat.js (skill có thể nằm ở .claude/skills/<tên>/ hoặc .claude/<tên>/)
ROOT = next((p for p in Path(__file__).resolve().parents if (p / 'engine' / 'pegflat.js').exists()), Path(__file__).resolve().parents[3])
ENGINE = ROOT / 'engine' / 'pegflat.js'
EXPRS = [('normal', 'Bình thường'), ('happy', 'Vui'), ('angry', 'Giận'), ('sad', 'Buồn'), ('surprised', 'Ngạc nhiên'), ('scared', 'Sợ')]
POSE_EXPR = {'coverEyes': 'scared', 'mouth': 'scared', 'chest': 'scared', 'facepalm': 'tired', 'scratch': 'sad', 'think': 'tired',
             'hips': 'angry', 'stop': 'angry', 'cheer': 'happy', 'clap': 'happy', 'wave': 'happy', 'beckon': 'happy', 'pray': 'closed'}
DEFAULT_POSES = ['lantern', 'point', 'think', 'scratch', 'coverEyes', 'cheer']

HTML = r"""<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><style>
body{margin:0;background:#f6f4ee;background-image:linear-gradient(#e8e5db 1px,transparent 1px),linear-gradient(90deg,#e8e5db 1px,transparent 1px);background-size:30px 30px;
font:700 15px/1.3 "Be Vietnam Pro","Segoe UI",sans-serif;color:#17120f}
main{width:1400px;padding:28px 32px 36px;box-sizing:border-box}
h1{font-size:28px;margin:0 0 4px}h2{font-size:19px;margin:26px 0 10px}
.row{display:flex;gap:12px;flex-wrap:wrap}.cell{text-align:center;width:204px}
.card{background:#fff;border:2.5px solid #17120f;border-radius:14px;overflow:hidden;margin-bottom:6px}
.card svg{display:block;width:100%;height:auto}small{display:block;color:#77716a;font-weight:600;font-size:12.5px}
#line{background:#fff;border:2.5px solid #17120f;border-radius:14px}
code{font:12px Consolas,monospace;color:#5c5750;white-space:pre-wrap;display:block;text-align:left;margin-top:6px}
</style></head><body><main id="m"></main>
<script src="__ENGINE__"></script>
<script>
const CHARS = __CHARS__, EXPRS = __EXPRS__, POSE_EXPR = __POSE_EXPR__;
const box = (vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const still = (d, o) => Object.assign({}, d, { t: 1, blink: false }, o);
let h = `<h1>Bảng nhân vật · style v4 lật đật phẳng</h1><small>engine/pegflat.js · flatChar()</small>`;
// dàn nhân vật
const W = Math.max(1300, CHARS.length * 190 + 60);   // ít vai thì không phóng to quá khổ
h += `<h2>Dàn nhân vật</h2><div id="line">` + box(`0 70 ${W} 420`, CHARS.map((c, i) => {
  const x = 120 + i * 190;
  return flatChar(x, 410, .6, still(c.def, {})) + `<text x="${x}" y="466" text-anchor="middle" font-family="'Be Vietnam Pro','Segoe UI',sans-serif" font-size="20" font-weight="700" fill="#5c5750">${c.name}</text>`;
}).join('')) + `</div>`;
for (const c of CHARS) {
  h += `<h2>${c.name} — 6 biểu cảm</h2><div class="row">` + EXPRS.map(([e, label]) =>
    `<div class="cell"><div class="card">${box('-150 -490 300 330', flatChar(0, 0, 1, still(c.def, { expr: e })))}</div>${label}</div>`).join('') + `</div>`;
  h += `<h2>${c.name} — động tác tay</h2><div class="row">` + c.poses.map(p =>
    `<div class="cell"><div class="card">${box('-170 -520 390 550', flatChar(0, 0, 1, still(c.def, { pose: p, expr: POSE_EXPR[p] || c.def.expr || 'normal' })))}</div><small>pose: ${p}</small></div>`).join('') + `</div>`;
  h += `<code>const ${c.id} = ${JSON.stringify(c.def)};</code>`;
}
document.getElementById('m').innerHTML = h;
</script></body></html>"""


def load_chars(path, poses):
    data = json.loads(Path(path).read_text(encoding='utf-8'))
    if isinstance(data, dict):
        data = [data]
    out = []
    for i, c in enumerate(data):
        if 'def' not in c:
            c = {'name': c.get('name', f'Vai {i + 1}'), 'def': {k: v for k, v in c.items() if k != 'name'}}
        name = c.get('name', f'Vai {i + 1}')
        ident = c.get('id') or ''.join(ch for ch in name.upper() if ch.isalnum() and ord(ch) < 128) or f'CHAR{i + 1}'
        out.append({'name': name, 'id': ident, 'def': c['def'], 'poses': poses or c.get('poses') or DEFAULT_POSES})
    return out


def main():
    for st in (sys.stdout, sys.stderr):   # console Windows mặc định cp1252, không in được tiếng Việt
        try: st.reconfigure(encoding='utf-8')
        except Exception: pass
    ap =argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('chars')
    ap.add_argument('-o', '--out', default='sheet.png')
    ap.add_argument('--poses', help='danh sách pose, phân cách bằng dấu phẩy')
    ap.add_argument('--html', action='store_true', help='giữ file HTML cạnh PNG')
    a = ap.parse_args()
    if not ENGINE.exists():
        sys.exit(f'Không thấy engine: {ENGINE}')
    chars = load_chars(a.chars, a.poses.split(',') if a.poses else None)
    html = (HTML.replace('__ENGINE__', ENGINE.as_uri())
                .replace('__CHARS__', json.dumps(chars, ensure_ascii=False))
                .replace('__EXPRS__', json.dumps(EXPRS, ensure_ascii=False))
                .replace('__POSE_EXPR__', json.dumps(POSE_EXPR)))
    out = Path(a.out).resolve()
    out.parent.mkdir(parents=True, exist_ok=True)
    html_path = out.with_suffix('.html') if a.html else Path(tempfile.mkdtemp()) / 'sheet.html'
    html_path.write_text(html, encoding='utf-8')

    from playwright.sync_api import sync_playwright
    with sync_playwright() as p:
        browser = None
        for kw in ({}, {'channel': 'msedge'}, {'channel': 'chrome'}):   # Chromium của Playwright, rồi Edge/Chrome có sẵn
            try:
                browser = p.chromium.launch(**kw); break
            except Exception:
                continue
        if browser is None:
            sys.exit('Không mở được trình duyệt: chạy "python -m playwright install chromium"')
        page = browser.new_page(viewport={'width': 1400, 'height': 900})
        errors = []
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.goto(html_path.as_uri())
        page.wait_for_timeout(300)
        page.screenshot(path=str(out), full_page=True)
        browser.close()
    if errors:
        sys.exit('Lỗi JS khi vẽ: ' + '; '.join(errors))
    print(f'Đã xuất {out}' + (f' và {html_path}' if a.html else ''))


if __name__ == '__main__':
    main()
