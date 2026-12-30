"""Giọng đọc: tạo tiếng (Vbee), dò mốc từng chữ cho bất kỳ file giọng nào, và nghe lại để soát.
Gọi qua dung.py. File giọng: vo/<mục>.mp3|wav|m4a, mốc chữ: vo/<mục>.json, bản đọc lại một đoạn: vo/<mục>_<đoạn>."""
import json, os, re, subprocess, sys, time, unicodedata, urllib.request, difflib
from pathlib import Path
import numpy as np


NOI = r'^\[(\w+)\]\s*'


def nguoi_noi(da):
    """{'01': [None, 'NA', ...]}: mã nhân vật nói từng đoạn, None là người dẫn chuyện."""
    R = {}
    for d in (da / 'kb.txt').read_text(encoding='utf-8-sig').splitlines():
        d = d.strip()
        if d.startswith('#'): m = R.setdefault(d[1:], [])
        elif d: q = re.match(NOI, d); m.append(q[1] if q else None)
    return R


def kich_ban(da):
    """kb.txt: mỗi mục bắt đầu bằng dòng #01, #02...; mỗi dòng là một đoạn. [MÃ] đầu dòng: nhân vật nói câu đó (không đọc lên)."""
    S = []
    for i, dong in enumerate((da / 'kb.txt').read_text(encoding='utf-8-sig').splitlines(), 1):
        dong = dong.strip()
        if not dong:
            continue
        if dong.startswith('#'):
            if not re.fullmatch(r'#\d\d', dong):
                sys.exit(f'kb.txt dòng {i}: tiêu đề mục phải là # và hai chữ số, ví dụ #01')
            S.append((dong[1:], []))
        elif not S:
            sys.exit('kb.txt phải bắt đầu bằng dòng #01')
        else:
            S[-1][1].append(re.sub(NOI, '', dong))
    if not S or not all(p for _, p in S) or len({i for i, _ in S}) < len(S):
        sys.exit('kb.txt: trống, có mục chưa có lời, hoặc trùng số mục')
    return S


def tim(vo, sid):
    return next((f for f in (vo / f'{sid}{d}' for d in ('.mp3', '.wav', '.m4a')) if f.exists()), None)


def doc_tieng(f, sr, loc=()):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), *loc, '-ac', '1', '-ar', str(sr), '-f', 's16le', '-'], capture_output=True)
    if r.returncode or not r.stdout:
        sys.exit(f'ffmpeg không đọc được {f}: ' + r.stderr.decode('utf-8', 'replace')[:300])
    return np.frombuffer(r.stdout, np.int16).astype(np.float32) / 32768


# ---------- Vbee: cần biến môi trường VBEE_TOKEN, VBEE_APP_ID, VBEE_VOICE_ID (không ghi vào file, không in ra)
def goi(url, body=None):
    h = {'Authorization': 'Bearer ' + os.environ['VBEE_TOKEN'], 'Content-Type': 'application/json'}
    try:
        with urllib.request.urlopen(urllib.request.Request(url, json.dumps(body).encode() if body else None, h), timeout=60) as r:
            return json.loads(r.read())
    except urllib.error.HTTPError as e:
        return {'error_message': f'HTTP {e.code} ' + e.read().decode('utf-8', 'replace')[:200]}
    except (OSError, ValueError) as e:
        return {'error_message': str(e)[:200]}


def vbee(vo, sid, tx, giong=None):
    f = vo / f'{sid}.mp3'
    thieu = [k for k in ('VBEE_TOKEN', 'VBEE_APP_ID', *(() if giong else ('VBEE_VOICE_ID',))) if not os.environ.get(k)]
    if thieu:
        sys.exit('Thiếu biến môi trường ' + ', '.join(thieu) + '. Không dùng Vbee thì tự bỏ file giọng vào vo/ rồi chạy: dung.py moc')
    d = goi('https://vbee.vn/api/v1/tts', {'app_id': os.environ['VBEE_APP_ID'], 'response_type': 'indirect', 'callback_url': 'https://example.com/', 'input_text': tx, 'voice_code': giong or os.environ['VBEE_VOICE_ID'], 'audio_type': 'mp3', 'bitrate': 128, 'speed_rate': '1.0'})
    q = (d.get('result') or {}).get('request_id')
    if not q:
        sys.exit(f'{sid}: Vbee báo lỗi: ' + str(d.get('error_message') or d)[:300])
    for _ in range(100):
        time.sleep(3)
        x = goi('https://vbee.vn/api/v1/tts/' + q).get('result') or {}
        if x.get('audio_link') or x.get('status') == 'FAILURE':
            break
    if not x.get('audio_link'):
        sys.exit(f'{sid}: Vbee không trả file (yêu cầu {q})')
    b = urllib.request.urlopen(x['audio_link'], timeout=120).read()   # link chỉ sống vài phút
    if len(b) < 5000:
        sys.exit(f'{sid}: file tiếng rỗng')
    f.write_bytes(b)
    print(sid, 'ký tự đã dùng:', x.get('characters'), flush=True)


# ---------- dò mốc: ghép ranh giới cụm lời (dấu câu) với khoảng lặng trong tiếng, dùng được với giọng của bất kỳ nguồn nào
def do_moc(vo, sid, tx):
    MP = tim(vo, sid)
    # ---- dò mốc: ghép ranh giới cụm lời với khoảng lặng
    SR=16000;v=doc_tieng(MP,SR)
    H=160;e=np.array([np.sqrt((v[i:i+400]**2).mean()+1e-12) for i in range(0,len(v)-400,H)]);db=20*np.log10(e);ng=np.percentile(db,95)-32;im=db<ng;T=len(db)*H/SR
    L=[];i=0
    while i<len(im):
        if im[i]:
            j=i
            while j<len(im) and im[j]:j+=1
            if j-i>=6:L.append((i*H/SR+.012,j*H/SR+.012))
            i=j
        else:i+=1
    dau=L[0][1] if L and L[0][0]<.05 else 0.;cuoi=L[-1][0] if L and L[-1][1]>T-.06 else T
    L=[g for g in L if g[0]>=dau+.05 and g[1]<=cuoi-.05]
    # chỗ đọc liền không nghỉ: thêm các điểm năng lượng trũng làm ứng viên (dài 0 giây)
    sm=np.convolve(db,np.ones(5)/5,'same')
    for i in range(6,len(sm)-6):
        x=i*H/SR+.012
        if sm[i]==sm[i-6:i+7].min() and dau+.1<x<cuoi-.1 and not any(p-.08<x<q+.08 for p,q in L):L.append((x,x))
    L.sort()
    P=[m for m in re.finditer(r'[^,.?!\n]+[,.?!\n]*',tx) if m.group().strip()];N=len(P)
    w=[len(m.group().split()) for m in P];ket=[m.group().strip()[-1] for m in P];doan=['\n\n' in m.group() for m in P]
    noi=(cuoi-dau)-sum(b-a for a,b in L);r=noi/sum(w) # giây một tiếng
    # quy hoạch động: ranh giới k (sau cụm k) đặt vào khoảng lặng g
    INF=1e9;M=len(L);nl=np.cumsum([0]+[b-a for a,b in L])
    def gia(k,g):
        d=L[g][1]-L[g][0];mong=.6 if doan[k] else .44 if ket[k]!=',' else .22;return .8*max(0,mong-d)/mong+(1.2 if d==0 else 0)+(2.5*max(0,d-.34) if ket[k]==',' else 1.2*max(0,d-.62) if not doan[k] else 0)
    C=np.full((N,M+1),INF);B=np.zeros((N,M+1),int)
    def tg(a,b): # tiếng nói thật giữa hai khoảng lặng a, b (chỉ số; -1 = đầu, M = cuối)
        s=dau if a<0 else L[a][1];f=cuoi if b==M else L[b][0];return f-s-(nl[b]-nl[a+1])
    for k in range(N):
        for g in range(M+1):
            if (g==M)!=(k==N-1):continue
            for p in ([-1] if k==0 else range(g)):
                c0=0 if k==0 else C[k-1,p]
                if c0>=INF:continue
                x=tg(p,g)/(w[k]*r);x=max(x,.02);c=c0+3*np.log(x)**2*min(1.5,w[k]/3)+(0 if g==M else gia(k,g))
                if c<C[k,g]:C[k,g]=c;B[k,g]=p
    if C[N-1,M]>=INF:raise SystemExit(f'{sid} LỖI: ít khoảng lặng hơn số cụm lời, không dò được mốc')
    g=M;R=[]
    for k in range(N-1,-1,-1):
        p=B[k,g];R.append((dau if k==0 else L[p][1],cuoi if g==M else L[g][0]));g=p
    R=R[::-1];S=[0.]*len(tx);E=[0.]*len(tx);t=0.
    for m,(a,b) in zip(P,R):
        s=m.group();n=len(s.rstrip())
        for i in range(len(s)):
            S[m.start()+i]=round(a+(b-a)*min(i,n)/n,3);E[m.start()+i]=round(a+(b-a)*min(i+1,n)/n,3)
    for i in range(1,len(tx)):
        S[i]=max(S[i],S[i-1]);E[i]=max(E[i],E[i-1])
    json.dump({'alignment':{'characters':list(tx),'character_start_times_seconds':S,'character_end_times_seconds':E}},open(vo/f'{sid}.json','w',encoding='utf-8'),ensure_ascii=False)
    xau=[(P[k].group().strip(),round((b-a)/w[k]/r,2)) for k,(a,b) in enumerate(R) if not .55<(b-a)/w[k]/r<1.75]
    print(f'dài gốc {cuoi:.2f}s, {sum(w)} tiếng, {N} cụm, sai lệch {C[N-1,M]/N:.2f}');print('NGHE LẠI các cụm này:',xau) if xau else None
    # soát độ nghỉ: phẩy ~0,22–0,27s, chấm ~0,44–0,48s, hết đoạn ~0,5–0,9s
    la=[(P[k].group().strip(),round(R[k+1][0]-R[k][1],2)) for k in range(N-1) if (ket[k]==',' and R[k+1][0]-R[k][1]>.36) or (ket[k]!=',' and R[k+1][0]-R[k][1]<.28)]
    print('NGHỈ LẠ sau cụm:',la,'(1–2 cụm lẻ là do giọng đọc; nhiều cụm liền nhau là lệch mốc)') if la else print('độ nghỉ khớp dấu câu')


# ---------- nghe lại: máy nhận giọng nói so lời đọc và mốc chữ với kịch bản
MODEL = 'sherpa-onnx-zipformer-vi-int8-2025-04-20'
def tai_model():
    kho = Path.home() / '.cache' / 'tao-nhan-vat'
    if not (kho / MODEL / 'tokens.txt').exists():
        import tarfile
        kho.mkdir(parents=True, exist_ok=True); f = kho / 'm.tar.bz2'
        print('Tải mô hình nghe tiếng Việt, một lần duy nhất...', flush=True)
        urllib.request.urlretrieve(f'https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/{MODEL}.tar.bz2', f)
        with tarfile.open(f) as z:
            z.extractall(kho, filter='data')
        f.unlink()
    return kho / MODEL


def nghe_lai(vo, S, muc=(), sua=False):
    try:
        import sherpa_onnx
    except ImportError:
        sys.exit('Cần cài thêm: pip install sherpa-onnx')
    m = str(tai_model()) + '/'
    r = sherpa_onnx.OfflineRecognizer.from_transducer(m + 'encoder-epoch-12-avg-8.int8.onnx', m + 'decoder-epoch-12-avg-8.onnx', m + 'joiner-epoch-12-avg-8.int8.onnx', m + 'tokens.txt', num_threads=4)
    nz = lambda s: re.findall(r'\w+', unicodedata.normalize('NFC', s).lower())
    for sid, _ in S:
        f = tim(vo, sid)
        if muc and sid not in muc or not f or not (vo / f'{sid}.json').exists():
            continue
        a = doc_tieng(f, 16000); W = []; p = 0
        while p < len(a):
            e = min(len(a), p + 16000 * 14)
            if e < len(a):   # cắt ở chỗ nhỏ tiếng nhất trong 5 giây cuối
                e = e - 80000 + int(np.convolve(np.abs(a[e - 80000:e]), np.ones(4000) / 4000, 'same').argmin())
            s = r.create_stream(); s.accept_waveform(16000, a[p:e]); r.decode_stream(s)
            for t, x in zip(s.result.tokens, s.result.timestamps):
                if t[0] in ' ▁' or not W: W.append([t.strip(' ▁'), x + p / 16000])
                else: W[-1][0] += t
            p = e
        J = json.loads((vo / f'{sid}.json').read_text(encoding='utf-8')); al = J['alignment']; tx = ''.join(al['characters'])
        R = [(nz(q.group())[0], al['character_start_times_seconds'][q.start()], q.start()) for q in re.finditer(r'\w+', tx)]
        A, B = [q[0] for q in R], [''.join(nz(q[0])) for q in W]; op = difflib.SequenceMatcher(None, A, B, autojunk=False).get_opcodes()
        print(f'== {sid}: lời khác:', ' | '.join(f"{' '.join(A[max(0, x - 1):y + 1])} -> {' '.join(B[max(0, u - 1):v + 1])}" for t, x, y, u, v in op if t != 'equal') or 'không')
        D = [(R[k][0], R[k][1], W[u + k - x][1] - R[k][1], R[k][2]) for t, x, y, u, v in op if t == 'equal' and y - x > 1 for k in range(x, y)]
        if not D:
            print('   không khớp được từ nào, kiểm tra lại file giọng'); continue
        md = float(np.median([d[2] for d in D])); L = [(w, round(t, 2), round(c - md, 2)) for w, t, c, _ in D if abs(c - md) > .35]
        print('   mốc lệch quá 0,35 giây:', L or 'không')
        if sua and L:
            f_ = np.interp(np.arange(len(tx)), [d[3] for d in D], [d[2] - md if abs(d[2] - md) > .3 else 0 for d in D])
            for K in ('character_start_times_seconds', 'character_end_times_seconds'):
                al[K] = [round(float(v), 3) for v in np.maximum.accumulate(np.clip(np.array(al[K]) + f_, 0, len(a) / 16000))]
            (vo / f'{sid}.json').write_text(json.dumps(J, ensure_ascii=False), encoding='utf-8'); print('   đã sửa mốc', sid)


def moc_nhap(ps):
    """Chưa có giọng: ước lượng 4 tiếng mỗi giây, nghỉ theo dấu câu, để dựng hình trước."""
    tx = '\n\n'.join(ps); S = []; E = []; t = 0.
    for c in tx:
        S.append(round(t, 3)); t += .25 if c == ' ' else .22 if c == ',' else .45 if c in '.?!' else .1 if c == '\n' else 0; E.append(round(t, 3))
    return {'characters': list(tx), 'character_start_times_seconds': S, 'character_end_times_seconds': E}, t + .25
