"""Tạo rãnh khẩu hình từ file giọng đọc, để miệng nhân vật khớp tiếng.

    python lipsync.py giong.wav -o giong.mouth.json [--fps 24] [--start 0]

WAV 16 bit đọc thẳng; mp3, m4a, mp4 cần có ffmpeg trên máy.
Kết quả: {"fps": 24, "start": 0, "mouths": "--rsmwwot..."}; mỗi ký tự một khung hình.
  - im lặng (miệng về biểu cảm)   r ngậm   s hé   m mở vừa   w mở to   o tròn   t khe răng
Trong trang: mouth = FLAT.mouthAt(track, t)
Đây là khớp theo độ to và độ sáng của tiếng, không nhận dạng từng âm.
"""
import argparse, array, json, math, shutil, subprocess, sys, wave
from pathlib import Path

RATE = 16000


def read_pcm(path):
    if path.suffix.lower() == '.wav':
        try:
            with wave.open(str(path)) as w:
                if w.getsampwidth() == 2:
                    a = array.array('h', w.readframes(w.getnframes()))
                    if sys.byteorder == 'big':
                        a.byteswap()
                    return a[::w.getnchannels()], w.getframerate()
        except wave.Error:
            pass
    if not shutil.which('ffmpeg'):
        sys.exit('Cần ffmpeg để đọc file này (hoặc đổi sang WAV 16 bit).')
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(path), '-vn', '-ac', '1', '-ar', str(RATE), '-f', 's16le', '-'], capture_output=True)
    if r.returncode or not r.stdout:
        sys.exit('ffmpeg không đọc được file: ' + r.stderr.decode('utf-8', 'replace').strip())
    return array.array('h', r.stdout[:len(r.stdout) // 2 * 2]), RATE


def mouths(pcm, rate, fps):
    step = rate / fps
    feats = []
    for i in range(math.ceil(len(pcm) / step)):
        seg = pcm[int(i * step):int((i + 1) * step)]
        if not seg:
            break
        rms = math.sqrt(sum(v * v for v in seg) / len(seg))
        zc = sum((a < 0) != (b < 0) for a, b in zip(seg, seg[1:])) / len(seg) * rate / 2   # Hz gần đúng
        feats.append((rms, zc))
    if not feats:
        return ''
    loud = sorted(f[0] for f in feats)
    top = loud[int(len(loud) * .95)] or 1
    voiced = sorted(z for r, z in feats if r > .3 * top) or [0]
    low = voiced[int(len(voiced) * .22)]
    out = []
    for r, z in feats:
        v = r / top
        if v < .06: c = '-'
        elif z > 2600: c = 't'                    # s, x, ch: tiếng xì
        elif v < .18: c = 'r'
        elif v < .38: c = 's'
        elif z <= low: c = 'o'                    # o, u, m: tiếng trầm
        elif v < .68: c = 'm'
        else: c = 'w'
        out.append(c)
    # khoảng lặng dưới 3 khung giữa câu: ngậm miệng, không trả về biểu cảm
    i = 0
    while i < len(out):
        j = i
        while j < len(out) and out[j] == '-':
            j += 1
        if 0 < j - i < 4 and i > 0 and j < len(out):
            out[i:j] = ['r'] * (j - i)
        i = max(j, i + 1)
    # giữ mỗi khẩu hình ít nhất 2 khung cho đúng nhịp vẽ tay
    for i in range(1, len(out), 2):
        out[i] = out[i - 1]
    return ''.join(out)


def main():
    for st in (sys.stdout, sys.stderr):
        try: st.reconfigure(encoding='utf-8')
        except Exception: pass
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('audio')
    ap.add_argument('-o', '--out')
    ap.add_argument('--fps', type=int, default=24)
    ap.add_argument('--start', type=float, default=0, help='giây trong video mà file giọng bắt đầu')
    a = ap.parse_args()
    src = Path(a.audio)
    if not src.exists():
        sys.exit(f'Không thấy {src}')
    out = Path(a.out) if a.out else src.with_suffix('.mouth.json')
    m = mouths(*read_pcm(src), a.fps)
    out.write_text(json.dumps({'fps': a.fps, 'start': a.start, 'mouths': m}), encoding='utf-8')
    print(f'Đã ghi {out}: {len(m)} khung, {len(m) / a.fps:.1f} giây')


if __name__ == '__main__':
    main()
