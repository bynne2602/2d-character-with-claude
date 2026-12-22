"""Đóng gói skill thành ZIP đúng cấu trúc để tải lên Claude:  python build_zip.py"""
import zipfile
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SKILL = ROOT / '.claude' / 'skills' / 'tao-nhan-vat-v4'
out = ROOT / 'dist' / f'{SKILL.name}.zip'
out.parent.mkdir(exist_ok=True)
with zipfile.ZipFile(out, 'w', zipfile.ZIP_DEFLATED) as z:
    for f in sorted(SKILL.rglob('*')):
        if f.is_file() and '__pycache__' not in f.parts:
            z.write(f, f'{SKILL.name}/{f.relative_to(SKILL).as_posix()}')
print(f'Đã đóng gói {out}')
