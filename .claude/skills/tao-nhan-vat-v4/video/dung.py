"""Dựng video hoạt hình 2D từ kịch bản. Chạy trong thư mục dự án (hoặc thêm -d <thư mục>).

  moi <thư mục> [--mau TÊN]  tạo dự án mới từ video mẫu: ke-chuyen (mặc định), giai-thich, shorts (dọc 9:16), doi-dau
  kich-ban                 đếm ký tự, ước lượng thời lượng
  giong [01 02 | 02_3]     đọc bằng Vbee các mục chưa có tiếng (02_3: đọc lại riêng đoạn 3 của mục 02, đếm từ 0)
  moc [01 02]              dò mốc chữ cho file giọng tự bỏ vào vo/ (01.mp3, 02.wav...)
  nghe-lai [01] [--sua]    máy nghe lại, chỉ ra chỗ đọc sai và mốc lệch
  khop                     ghép giọng thành dòng thời gian (chưa có giọng thì dùng nhịp nháp, không tiếng)
  kiem                     vẽ thử mọi cảnh, báo cảnh lỗi và cụm từ không khớp lời
  xem [từ] [đến] [--luc .75]   bảng 20 cảnh một ảnh, ra out/xem-*.jpg
  chup "Cụm mở cảnh:.5" ...    chụp cảnh tại nửa thời lượng, ra out/chup.jpg
  thu <file.js>            thử hình lẻ (file trả về mảng hàm t=>...), ra out/thu.jpg
  kho [tên-kho]            ảnh danh mục kho hình, ra out/kho-<tên>.jpg
  tieng                    trộn giọng và tiếng động, ra out/tieng.wav
  anh-bia                  vẽ web/anh-bia.js, ra out/anh-bia.jpg
  xuat [--luong 4]         khop + tieng + dựng hình, ra out/video.mp4
Cần: Python 3.9+, ffmpeg, pip install playwright numpy scipy."""
import argparse, base64, json, os, re, shutil, subprocess, sys, time, wave
from pathlib import Path

GOC = Path(__file__).resolve().parent
sys.path.insert(0, str(GOC))
CH = {'tieu_de': 'Video mới', 'khung': '16:9', 'giong_vai': {}, 'toc_do': 1.0, 'nghi': {}, 'nghi_doan': .22, 'nghi_muc': .75, 'bo_tieng': [], 'do_to_tieng': 1.0, 'do_to': -16, 'fps': 24, 'crf': 18}

KHUNG = {'16:9': (1280, 720), '9:16': (720, 1280), '1:1': (720, 720)}   # nhân 1,5 ra điểm ảnh: 1920x1080, 1080x1920, 1080x1080


def cau_hinh(da):
    f = da / 'cau-hinh.json'
    c = json.loads(f.read_text(encoding='utf-8-sig')) if f.exists() else {}
    la = set(c) - set(CH)
    if la: sys.exit(f'cau-hinh.json có khoá lạ: {", ".join(la)}. Có: {", ".join(CH)}')
    if c.get('khung', '16:9') not in KHUNG: sys.exit(f'cau-hinh.json: khung phải là một trong {", ".join(KHUNG)}')
    return {**CH, **c}


class Trang:
    """Mở web/trang.html của dự án trong trình duyệt ẩn."""
    def __init__(s, da, them=''): s.da, s.loi, s.them = da, [], them
    def __enter__(s):
        from playwright.sync_api import sync_playwright
        s.pw = sync_playwright().start(); s.b = None
        for kw in ({}, {'channel': 'msedge'}, {'channel': 'chrome'}):
            try: s.b = s.pw.chromium.launch(**kw); break
            except Exception: continue
        if not s.b:
            s.pw.stop(); sys.exit('Không mở được trình duyệt: chạy "python -m playwright install chromium"')
        s.p = s.b.new_page(viewport={'width': 200, 'height': 200})
        s.p.on('pageerror', lambda e: s.loi.append(str(e).split('\n')[0] + ' ' + ' '.join(re.findall(r'web/([\w./-]+:\d+)', getattr(e, 'stack', '') or '')[:1])))
        s.p.on('console', lambda m: s.loi.append(m.text[:300]) if m.type in ('error', 'warning') else None)
        s.p.goto((s.da / 'web' / 'trang.html').as_uri() + s.them)
        try: s.p.evaluate('window.ready')
        except Exception as e: s.loi.append(str(e)[:200])
        if s.p.evaluate("typeof draw!=='function'||!window.ready"):
            s.__exit__(); sys.exit('Trang không chạy được:\n  ' + '\n  '.join(s.loi))
        return s
    def __exit__(s, *a): s.b.close(); s.pw.stop()
    def bao(s):
        for x in dict.fromkeys(s.loi): print('LỖI', x)
        return len(set(s.loi))


def luu(ten, url, da):
    f = da / 'out' / ten; f.parent.mkdir(exist_ok=True); f.write_bytes(base64.b64decode(url.split(',')[1])); print(f)


def moi(a):
    d = Path(a.muc[0]) if a.muc else sys.exit('Thiếu tên thư mục: dung.py moi <thư mục>')
    if d.exists() and any(d.iterdir()): sys.exit(f'{d} đã có và không trống')
    MAU = sorted(f.name for f in (GOC / 'mau').iterdir() if f.is_dir())
    if a.mau not in MAU: sys.exit(f'Không có mẫu "{a.mau}". Có: {", ".join(MAU)}')
    shutil.copytree(GOC / 'mau' / a.mau, d, dirs_exist_ok=True); shutil.copytree(GOC / 'web', d / 'web', dirs_exist_ok=True)
    e = GOC.parent / 'engine'
    for f in ('pegflat.js', 'flatbug.js'): shutil.copy(e / f, d / 'web' / f)
    N = {v['id']: {**v['def'], 'voice': v['id']} for g in json.loads((GOC.parent / 'examples' / 'dan-nhan-vat.json').read_text(encoding='utf-8')) for v in g['vai'] if 'def' in v}
    (d / 'web' / 'kho' / 'nhan-vat.js').write_text("// Nhân vật mẫu của skill: vẽ bằng C(NV.MINH, x, y, cỡ, t, {expr, pose})\nKhoHinh.them('nhan-vat','Nhân vật mẫu mọi thể loại (NV.MINH, NV.CONGCHUA...)',()=>({NV:{\n" + ',\n'.join(f'{k}:{json.dumps(v, ensure_ascii=False)}' for k, v in N.items()) + '\n}}));\n', encoding='utf-8')
    (d / 'vo').mkdir(exist_ok=True); khop(d); print(f'Đã tạo {d}. Hình được chép riêng cho dự án nên cập nhật skill không làm đổi video cũ.')


def khop(da):
    import numpy as np
    from giong import kich_ban, nguoi_noi, tim, doc_tieng, moc_nhap
    c = cau_hinh(da); S = kich_ban(da); vo = da / 'vo'; SR = 44100; toc = c['toc_do']; out = [np.zeros(int(.4 * SR), np.float32)]
    n = len(out[0]); text = ''; dau = []; cuoi = []; secs = []; nhap = []; ai = []; vai = nguoi_noi(da); that = False

    def doan(ten, ps):
        f = tim(vo, ten)
        if f:
            j = vo / f'{ten}.json'
            if not j.exists(): sys.exit(f'{f.name} chưa có mốc chữ: chạy dung.py moc {ten}')
            a = doc_tieng(f, SR, ('-af', f'atempo={toc}')); al = json.loads(j.read_text(encoding='utf-8'))['alignment']; k = toc
            if ''.join(al['characters']) != '\n\n'.join(ps): sys.exit(f'Lời mục {ten} đã đổi sau khi thu: thu lại hoặc chạy dung.py moc {ten}')
            to = a[np.convolve(np.abs(a), np.ones(2000) / 2000, 'same') > .01]; g = min(3.2, .105 / np.sqrt((to ** 2).mean())) if len(to) else 1
        else:
            al, d = moc_nhap(ps); a = np.zeros(int(d * SR), np.float32); g = k = 1; nhap.append(ten)
        s, e = [v / k for v in al['character_start_times_seconds']], [v / k for v in al['character_end_times_seconds']]; idx = []; p = 0
        for x in ps: idx.append((p, p + len(x))); p += len(x) + 2
        cat = [0] + [(e[idx[i][1] - 1] + s[idx[i + 1][0]]) / 2 for i in range(len(ps) - 1)] + [len(a) / SR]
        return a, s, e, g, idx, cat

    for sid, ps in S:
        n0 = len(nhap); goc = doan(sid, ps); du = all(tim(vo, f'{sid}_{k}') for k in range(len(ps))); that |= bool(tim(vo, sid)) or du
        if du: del nhap[n0:]
        secs.append(n / SR)
        for k, tx in enumerate(ps):
            rieng = tim(vo, f'{sid}_{k}'); a, s, e, g, idx, cat = doan(f'{sid}_{k}', [tx]) if rieng else goc; i = 0 if rieng else k
            x = (a[int(cat[i] * SR):int(cat[i + 1] * SR)] * g).copy(); r = min(int(.012 * SR), len(x) // 2)
            if r: x[:r] *= np.linspace(0, 1, r); x[-r:] *= np.linspace(1, 0, r)
            off = n / SR - cat[i]
            for j in range(*idx[i]): dau.append(round(s[j] + off, 3)); cuoi.append(round(e[j] + off, 3))
            if vai[sid][k]: ai.append([dau[-len(tx)], cuoi[-1], vai[sid][k]])
            text += tx + '\n'; dau.append(cuoi[-1]); cuoi.append(cuoi[-1])
            z = np.zeros(int(c['nghi'].get(f'{sid}_{k}', c['nghi_doan'] if k < len(ps) - 1 else c['nghi_muc']) * SR), np.float32); out += [x, z]; n += len(x) + len(z)
    x = np.concatenate(out); x = np.tanh(x) if np.abs(x).max() > .98 else x; (da / 'out').mkdir(exist_ok=True); np.save(da / 'out' / 'giong.npy', x)
    w, h = KHUNG[c['khung']]; mieng = None
    if that:   # khẩu hình theo tiếng thật
        sys.path.insert(0, str(GOC.parent / 'scripts')); from lipsync import mouths
        mieng = mouths((x[::3] * 32767).astype(int).tolist(), SR / 3, c['fps'])
    js = json.dumps({'text': text, 's': dau, 'e': cuoi, 'secs': secs, 'dur': len(x) / SR, 'w': w, 'h': h, 'fps': c['fps'], 'ai': ai, 'mieng': mieng}, ensure_ascii=False)
    (da / 'web' / 'thoi-gian.js').write_text('window.TL=' + js, encoding='utf-8')
    print(f'Thời lượng {int(len(x) / SR // 60)}:{len(x) / SR % 60:04.1f}' + (f', nhịp nháp chưa có giọng: {", ".join(nhap)}' if nhap else ''))


def kiem(da):
    with Trang(da) as t:
        r = t.p.evaluate("""()=>{const r=[];for(const[i,s]of SHOTS.entries()){if(!(s.d>.05))r.push(`cảnh ${i} "${s.a}" dài ${(s.d||0).toFixed(2)} giây: sai thứ tự hoặc trùng cụm mở cảnh`);else for(const u of[.05,.5,.95])try{draw(s.t0+s.d*u)}catch(e){r.push(`cảnh ${i} "${s.a}": ${e.message}`);break}
          for(const[n,q]of s.sfx||[])if(typeof q==='string')s.q(q);if(s.d>7)r.push(`(nhắc) cảnh ${i} "${s.a}" dài ${s.d.toFixed(1)} giây, nên tách`)}return r}""")
        n = t.p.evaluate('SHOTS.length'); loi = [x for x in r if not x.startswith('(')]
        for x in r: print(x if x.startswith('(') else 'LỖI ' + x)
        k = t.bao() + len(loi); print(f'{n} cảnh, ' + (f'{k} lỗi' if k else 'không lỗi')); return k


def bang(da, muc, ten, cot=4, w=480, h=270):   # muc: [(giây, chữ)]
    with Trang(da) as t:
        W, H = t.p.evaluate('[W,H]')
        if W < H: cot, w = min(len(muc), cot * 2), w * 3 // 5
        h = w * H // W
        u = t.p.evaluate("""([M,c,w,h])=>{const o=document.createElement('canvas');o.width=c*w;o.height=h*Math.ceil(M.length/c);const g=o.getContext('2d');g.font='18px sans-serif';M.forEach(([i,f],k)=>{const s=typeof i==='number'?SHOTS[i]:SHOTS.find(s=>s.a.startsWith(i));if(!s){console.error('không có cảnh '+i);return}try{draw(s.t0+s.d*f)}catch(e){console.error('cảnh '+s.a+': '+e.message)}const x=(k%c)*w,y=(k/c|0)*h;g.drawImage(cv,x,y,w,h);const T=SHOTS.indexOf(s)+' · '+s.a+' · '+s.d.toFixed(1)+'s';g.fillStyle='#000c';g.fillRect(x,y+h-24,g.measureText(T).width+10,24);g.fillStyle='#fff';g.fillText(T,x+5,y+h-7)});return o.toDataURL('image/jpeg',.88)}""", [muc, cot, w, h])
        luu(ten, u, da); t.bao()


def tieng(da):
    import numpy as np, am_thanh as A
    from giong import doc_tieng
    c = cau_hinh(da); v = np.load(da / 'out' / 'giong.npy'); fx = np.zeros(len(v), np.float32)
    with Trang(da) as t:
        L = t.p.evaluate("SHOTS.flatMap(s=>(s.sfx||[]).map(([n,t,o=0])=>[n,s.t0+o+(typeof t==='string'?s.q(t):t)]))"); t.bao()
    for i, (n, at) in enumerate(sorted(L, key=lambda x: x[1])):
        bo = i in c['bo_tieng']; f = next((da / 'tieng' / (n + d) for d in ('.wav', '.mp3', '.ogg') if (da / 'tieng' / (n + d)).exists()), None)
        if not f and n not in A.LV: sys.exit(f'Không có tiếng "{n}". Có: {", ".join(A.LV)}; hoặc bỏ file vào tieng/{n}.wav')
        print(f'{i:3} {at:6.1f}s {n}' + (' (bỏ)' if bo else ''))
        if bo: continue
        x = doc_tieng(f, A.SR) if f else getattr(A, n)(); x = x / max(1e-6, np.abs(x).max()) * (A.LV[n][0] if n in A.LV else .1) * c['do_to_tieng']
        a = max(0, int(at * A.SR)); b = min(len(v), a + len(x)); fx[a:b] += x[:b - a].astype(np.float32)
    y = v + fx; y = (y * 32767 / max(1, np.abs(y).max() / .97)).astype(np.int16); tho = da / 'out' / '_tho.wav'; ra = da / 'out' / 'tieng.wav'
    with wave.open(str(tho), 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(A.SR); w.writeframes(y.tobytes())

    def do(loc):
        r = subprocess.run(['ffmpeg', '-hide_banner', '-nostats', '-i', str(tho), '-af', loc + 'ebur128', '-f', 'null', '-'], capture_output=True, text=True, encoding='utf-8', errors='replace').stderr
        m = re.findall(r'I:\s+(-?[\d.]+) LUFS', r); return float(m[-1]) if m else -70
    loc = lambda g: f'aresample=176400,volume={g:.2f}dB,alimiter=limit=0.8:attack=3:release=80:level=false,aresample={A.SR},'
    g = 0; I = do('')
    if I > -50 and np.abs(v).max() > .001:   # có giọng thật: đưa về độ to chung, đo lại sau bộ chặn đỉnh
        for _ in range(3): g += c['do_to'] - I; I = do(loc(g))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', str(tho), '-af', loc(g).rstrip(','), str(ra)], check=True); tho.unlink(); print(f'{ra} ({I:.1f} LUFS)')


def _xuat(da, i, n):
    c = cau_hinh(da); fps = c['fps']
    with Trang(da) as t:
        N = int(t.p.evaluate('TL.dur') * fps); a, z = N * i // n, N * (i + 1) // n
        ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'image2pipe', '-c:v', 'mjpeg', '-framerate', str(fps), '-i', '-', '-c:v', 'libx264', '-preset', 'medium', '-tune', 'animation', '-crf', str(c['crf']), '-pix_fmt', 'yuv420p', '-threads', '2', str(da / 'out' / f'_{i}.mp4')], stdin=subprocess.PIPE)
        t0 = time.time()
        for f in range(a, z, 6):
            for u in t.p.evaluate('([f,e,k])=>{const r=[];for(let i=f;i<e;i++)r.push(shotT((i+.01)/k,.93));return r}', [f, min(z, f + 6), fps]): ff.stdin.write(base64.b64decode(u.split(',')[1]))
            if (f - a) % 600 == 0: print(f'phần {i + 1}: {f - a}/{z - a} khung, {time.time() - t0:.0f} giây', flush=True)
        ff.stdin.close(); sys.exit(ff.wait() or (1 if t.bao() else 0))


def xuat(da, luong):
    khop(da)
    if kiem(da): sys.exit('Sửa các lỗi trên rồi xuất lại.')
    tieng(da); o = da / 'out'
    P = [subprocess.Popen([sys.executable, __file__, '-d', str(da), '_xuat', str(i), str(luong)]) for i in range(luong)]
    if any([p.wait() for p in P]): sys.exit('Có phần dựng hình bị lỗi, xem thông báo ở trên.')
    (o / '_l.txt').write_text(''.join(f"file '_{i}.mp4'\n" for i in range(luong)))
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', str(o / '_l.txt'), '-i', str(o / 'tieng.wav'), '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', str(o / 'video.mp4')], check=True)
    for i in range(luong): (o / f'_{i}.mp4').unlink()
    (o / '_l.txt').unlink(); print(o / 'video.mp4')


def main():
    for st in (sys.stdout, sys.stderr):
        try: st.reconfigure(encoding='utf-8')
        except Exception: pass
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('-d', '--du-an', default='.'); ap.add_argument('lenh'); ap.add_argument('muc', nargs='*')
    ap.add_argument('--luc', type=float, default=.75); ap.add_argument('--luong', type=int, default=max(1, min(4, (os.cpu_count() or 2) // 2))); ap.add_argument('--sua', action='store_true'); ap.add_argument('--mau', default='ke-chuyen')
    a = ap.parse_args(); L = a.lenh; da = Path(a.du_an).resolve()
    if L == 'moi': return moi(a)
    if not (da / 'kb.txt').exists(): sys.exit(f'{da} không phải thư mục dự án (không có kb.txt). Tạo mới: dung.py moi <thư mục>')
    if L in ('kich-ban', 'giong', 'moc', 'nghe-lai'):
        import giong as G
        S = G.kich_ban(da); vo = da / 'vo'; vo.mkdir(exist_ok=True); D = dict(S)
        def loi(m):
            k = m.split('_'); return '\n\n'.join(D[k[0]]) if len(k) == 1 else D[k[0]][int(k[1])]
        try: [loi(m) for m in a.muc]
        except (KeyError, IndexError, ValueError): sys.exit('Mục không có trong kb.txt: ' + ' '.join(a.muc))
        if L == 'kich-ban':
            n = sum(len(loi(i)) for i in D); w = sum(len(loi(i).split()) for i in D)
            for i in D: print(i, len(loi(i)), 'ký tự,', len(D[i]), 'đoạn')
            print(f'Tổng {n} ký tự, {w} tiếng, khoảng {w / 210:.1f} phút')
        elif L == 'giong':
            gv, ai = cau_hinh(da)['giong_vai'], G.nguoi_noi(da); L = []
            if set(gv) - {v for x in ai.values() for v in x}: sys.exit('giong_vai có mã không xuất hiện trong kb.txt: ' + ', '.join(set(gv) - {v for x in ai.values() for v in x}))
            for m in a.muc or list(D):   # mục có nhiều giọng thì đọc riêng từng đoạn
                L += [f'{m}_{k}' for k in range(len(D[m]))] if '_' not in m and any(v in gv for v in ai[m]) else [m]
            for m in L:
                if G.tim(vo, m): print(m, 'đã có tiếng, bỏ qua (xoá file trong vo/ để đọc lại)'); continue
                i, _, k = m.partition('_'); G.vbee(vo, m, loi(m), gv.get(ai[i][int(k)]) if k else None); print('==', m); G.do_moc(vo, m, loi(m))
        elif L == 'moc':
            for m in a.muc or [m for m in [*D, *(f'{i}_{k}' for i in D for k in range(len(D[i])))] if G.tim(vo, m)]:
                if not G.tim(vo, m): sys.exit(f'Không thấy vo/{m}.mp3 (hoặc .wav, .m4a)')
                print('==', m); G.do_moc(vo, m, loi(m))
        else: G.nghe_lai(vo, S, a.muc, a.sua)
    elif L == 'khop': khop(da)
    elif L == 'kiem': sys.exit(1 if kiem(da) else 0)
    elif L == 'xem':
        with Trang(da) as t: n = t.p.evaluate('SHOTS.length')
        x, z = int(a.muc[0]) if a.muc else 0, min(n, int(a.muc[1]) if len(a.muc) > 1 else n)
        for i in range(x, z, 20): bang(da, [[k, a.luc] for k in range(i, min(z, i + 20))], f'xem-{i:03}.jpg')
    elif L == 'chup':
        M = [re.fullmatch(r'(.*?)(?::(\d*\.?\d+))?', m) for m in a.muc]; bang(da, [[m[1], float(m[2] or .5)] for m in M], 'chup.jpg', 2 if len(M) > 1 else 1, 960, 540)
    elif L == 'thu':
        if not a.muc: sys.exit('Thiếu tên file: dung.py thu <file.js>')
        with Trang(da) as t:
            u = t.p.evaluate("""s=>{const F=(0,eval)(s),o=document.createElement('canvas');o.width=1920;const hh=640*H/W;o.height=hh*Math.ceil(F.length/3);const g=o.getContext('2d');F.forEach((f,k)=>{X=ctxMain;X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=1;SZ='day';X.save();full('#f4ead2');try{f(1.4)}catch(e){console.error('hình '+k+': '+e.message)}X.restore();g.drawImage(cv,(k%3)*640,(k/3|0)*hh,640,hh)});return o.toDataURL('image/jpeg',.9)}""", (Path(a.muc[0])).read_text(encoding='utf-8'))
            luu('thu.jpg', u, da); t.bao()
    elif L == 'kho':
        with Trang(da) as t:
            K = t.p.evaluate('KhoHinh._')
            if not a.muc: print('\n'.join(f'{k:24}{v}' for k, v in K.items()) + '\nXem hình: dung.py kho <tên>'); return
            t.p.add_script_tag(content=(GOC / 'danh-muc.js').read_text(encoding='utf-8'))
            for k in (K if a.muc == ['tat-ca'] else a.muc):
                if k not in K: sys.exit(f'Không có kho "{k}"')
                u = t.p.evaluate('k=>danhMuc(k)', k)
                if u: luu(f'kho-{k}.jpg', u, da)
    elif L == 'tieng': tieng(da)
    elif L == 'anh-bia':
        with Trang(da) as t:
            u = t.p.evaluate("""s=>{X=ctxMain;X.setTransform(SS,0,0,SS,0,0);X.globalAlpha=1;SZ='day';X.save();(0,eval)(s)(1.2);X.restore();const o=document.createElement('canvas');o.width=W>H?1280:cv.width;o.height=o.width*H/W;o.getContext('2d').drawImage(cv,0,0,o.width,o.height);return o.toDataURL('image/jpeg',.95)}""", (da / 'web' / 'anh-bia.js').read_text(encoding='utf-8')); luu('anh-bia.jpg', u, da); t.bao()
    elif L == 'xuat': xuat(da, max(1, a.luong))
    elif L == '_xuat': _xuat(da, int(a.muc[0]), int(a.muc[1]))
    else: ap.error(f'không có lệnh "{L}"')


if __name__ == '__main__':
    main()
