"""Xuất bảng nhân vật (và côn trùng) ra PNG bằng chính engine của skill.

    python render_sheet.py chars.json [thư_mục_nhân_vật ...] -o sheet.png [--poses lantern,point] [--html]

chars.json: [{"name": "Tôi", "def": {...khai báo flatChar...}, "poses": ["lantern"]}, ...]
            hoặc một object đơn. Côn trùng: {"name": "Bọ cạp", "bug": {"kind": "scorpion"}}.
            Có thể đưa nhiều file, hoặc cả thư mục chứa các file .json.
Bảng gồm: dàn nhân vật, dàn ở nền tối, cỡ ảnh thu nhỏ, 6 biểu cảm, khẩu hình khi nói, động tác tay.
Khai báo sai (tên tóc, màu, động tác...) thì dừng và chỉ ra chỗ sai.
"""
import argparse, json, sys, tempfile
from pathlib import Path

# engine nằm ngay trong thư mục skill, nên chép riêng thư mục skill đi đâu cũng chạy
ENGINE = Path(__file__).resolve().parents[1] / 'engine' / 'pegflat.js'
BUGS = ENGINE.with_name('flatbug.js')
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
#dark{background:#1f2740;border:2.5px solid #17120f;border-radius:14px;padding:6px;height:200px}#dark svg{height:200px}#tiny{display:flex;gap:6px;align-items:center;flex-wrap:wrap;max-width:420px}
#line{background:#fff;border:2.5px solid #17120f;border-radius:14px}
code{font:12px Consolas,monospace;color:#5c5750;white-space:pre-wrap;overflow-wrap:anywhere;display:block;text-align:left;margin-top:6px}
</style></head><body><main id="m"></main>
<script src="__ENGINE__"></script><script src="__BUGS__"></script>
<script>
const ALL = __CHARS__, CHARS = ALL.filter(c => !c.bug), BUGLIST = ALL.filter(c => c.bug), EXPRS = __EXPRS__, POSE_EXPR = __POSE_EXPR__;
const box = (vb, inner) => `<svg viewBox="${vb}" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const close = (d) => `-150 ${Math.round(FLAT.headY(d)) - 182} 300 330`;   // khung cận mặt, theo dáng người
const still = (d, o) => Object.assign({}, d, { t: 1, blink: false }, o);
const bad = CHARS.flatMap(c => FLAT.check(c.def).concat(c.poses.filter(p => !FLAT.poses.includes(p)).map(p => `pose: không có "${p}". Có: ${FLAT.poses.join(', ')}`)).map(m => `${c.name} · ${m}`)).concat(BUGLIST.flatMap(c => BUG.check(c.bug).map(m => `${c.name} · ${m}`)));
if (bad.length) throw new Error('KHAI BÁO SAI\n  ' + bad.join('\n  '));
let h = `<h1>Bảng nhân vật · style v4 lật đật phẳng</h1><small>engine/pegflat.js · flatChar()</small>`;
// dàn nhân vật
const W = Math.max(1300, CHARS.length * 190 + 60);   // ít vai thì không phóng to quá khổ
if (CHARS.length) h += `<h2>Dàn nhân vật</h2><div id="line">` + box(`0 70 ${W} 420`, CHARS.map((c, i) => {
  const x = 120 + i * 190;
  return flatChar(x, 410, .6, still(c.def, {})) + `<text x="${x}" y="466" text-anchor="middle" font-family="'Be Vietnam Pro','Segoe UI',sans-serif" font-size="20" font-weight="700" fill="#5c5750">${c.name}</text>`;
}).join('')) + `</div>`;
if (CHARS.length) h += `<h2>Nền tối và cỡ ảnh thu nhỏ</h2><div class="row"><div id="dark">` + box(`0 0 ${CHARS.length * 190 + 60} 330`, CHARS.map((c, i) => flatChar(120 + i * 190, 310, .6, still(c.def, {}))).join('')) + `</div><div id="tiny">` + CHARS.map(c => `<svg width="46" height="62" viewBox="-170 -480 340 500">${flatChar(0, 0, 1, still(c.def, { level: 2 }))}</svg>`).join('') + `</div></div>`;
if (BUGLIST.length) h += `<h2>Côn trùng</h2><div class="row">` + BUGLIST.flatMap(c => ['normal', 'happy', 'angry', 'scared', 'dead'].map(e => `<div class="cell"><div class="card">${box('-190 -230 380 260', flatBug(0, 0, 1, still(c.bug, { expr: e })))}</div><small>${c.name} · ${e}</small></div>`)).join('') + `</div>`;
for (const c of CHARS) {
  h += `<h2>${c.name} — 6 biểu cảm</h2><div class="row">` + EXPRS.map(([e, label]) =>
    `<div class="cell"><div class="card">${box(close(c.def), flatChar(0, 0, 1, still(c.def, { expr: e })))}</div>${label}</div>`).join('') + `</div>`;
  h += `<h2>${c.name} — khẩu hình khi nói</h2><div class="row">` + FLAT.mouths.map((m, i) =>
    `<div class="cell"><div class="card">${box(close(c.def), flatChar(0, 0, 1, still(c.def, { mouth: m, expr: i % 2 ? 'happy' : 'normal' })))}</div><small>mouth: ${m}</small></div>`).join('') + `</div>`;
  h += `<h2>${c.name} — động tác tay</h2><div class="row">` + c.poses.map(p =>
    `<div class="cell"><div class="card">${box('-170 -520 390 550', flatChar(0, 0, 1, still(c.def, { pose: p, expr: POSE_EXPR[p] || c.def.expr || 'normal' })))}</div><small>pose: ${p}</small></div>`).join('') + `</div>`;
  h += `<code>const ${c.id} = ${JSON.stringify(c.def)};</code>`;
}
document.getElementById('m').innerHTML = h;
</script></body></html>"""


def load_chars(paths, poses):
    data = []
    for path in paths:
        path = Path(path)
        if not path.exists():
            sys.exit(f'Không thấy {path}')
        for f in (sorted(path.glob('*.json')) if path.is_dir() else [path]):
            d = json.loads(f.read_text(encoding='utf-8'))
            data += d if isinstance(d, list) else [d]
    if not data:
        sys.exit('Không có nhân vật nào để vẽ')
    out = []
    for i, c in enumerate(data):
        if 'bug' in c:
            out.append({'name': c.get('name', c['bug'].get('kind', 'bọ')), 'bug': c['bug']})
            continue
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
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('chars', nargs='+')
    ap.add_argument('-o', '--out', default='sheet.png')
    ap.add_argument('--poses', help='danh sách pose, phân cách bằng dấu phẩy')
    ap.add_argument('--html', action='store_true', help='giữ file HTML cạnh PNG')
    a = ap.parse_args()
    if not ENGINE.exists():
        sys.exit(f'Không thấy engine: {ENGINE}')
    chars = load_chars(a.chars, a.poses.split(',') if a.poses else None)
    html = (HTML.replace('__ENGINE__', ENGINE.as_uri()).replace('__BUGS__', BUGS.as_uri())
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
        if not errors:
            page.screenshot(path=str(out), full_page=True)
        browser.close()
    if errors:
        sys.exit('\n'.join(errors))
    print(f'Đã xuất {out}' + (f' và {html_path}' if a.html else ''))


if __name__ == '__main__':
    main()
