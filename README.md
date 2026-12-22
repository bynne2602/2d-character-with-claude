# Skill tạo nhân vật 2D bằng Claude

Tả nhân vật bằng lời, Claude vẽ ra một nhân vật hoạt hình 2D và giữ nhân vật đó giống hệt nhau ở mọi cảnh. Phong cách "lật đật phẳng": đầu tròn to, viền mực đều, màu phẳng.

- 19 kiểu tóc, 6 loại mũ, 5 khuôn mặt, 4 kiểu mắt, 6 dáng người, 12 trang phục, 4 hoạ tiết vải
- 14 biểu cảm (mỗi biểu cảm có bản mạnh cho thumbnail), 25 động tác tay
- 12 con vật: bọ cạp, ong, ong vò vẽ, kiến, gián, ruồi, bọ rùa, nhện, muỗi, bọ hung, sâu, bướm
- Miệng khớp với file giọng đọc, đổi biểu cảm có chuyển tiếp

## Cài vào ứng dụng Claude

1. Tải file **[tao-nhan-vat-v4.zip](https://github.com/bynne2602/2d-character-with-claude/raw/main/tao-nhan-vat-v4.zip)**. Đừng dùng nút Code → Download ZIP: file đó chứa cả repo nên Claude không nhận ra skill.
2. Trong Claude, vào **Customize → Skills**, tải file ZIP lên và bật skill.
3. Gõ thử: *"Dùng skill nhân vật 2D, tạo một chàng trai tóc rối, kính tròn, áo hoodie xanh, tính tò mò."*

## Cài cho Claude Code

Giải nén file ZIP trên vào `~/.claude/skills/`, sao cho có `~/.claude/skills/tao-nhan-vat-v4/SKILL.md`. Hoặc:

```bash
git clone https://github.com/bynne2602/2d-character-with-claude.git
cd 2d-character-with-claude
pip install -r requirements.txt
claude
```

Xuất bảng nhân vật cần Python 3.9+ và Chrome hoặc Edge. Nếu báo không mở được trình duyệt: `python -m playwright install chromium`.

## Dùng thử

```bash
python .claude/skills/tao-nhan-vat-v4/scripts/render_sheet.py .claude/skills/tao-nhan-vat-v4/examples/dan-moi.json -o out/sheet.png
```

Mở `demo/index.html` bằng trình duyệt để xem nhân vật chuyển động. Mọi tuỳ chọn nằm ở [`references/options.md`](.claude/skills/tao-nhan-vat-v4/references/options.md).

## Nâng cấp từ bản trước

Khai báo nhân vật cũ vẫn chạy và giữ phong cách cũ; muốn nét mới thì thêm `fine: true`. Hai thay đổi cần biết:

- `engine/pegflat.js` đã chuyển vào `.claude/skills/tao-nhan-vat-v4/engine/`. Trang nào đang nạp đường dẫn cũ thì sửa lại.
- Gậy và đuốc đứng ra ngoài mặt; tay che mắt, che miệng, úp mặt được vẽ lại có ngón.

## Phát triển

```bash
node .claude/skills/tao-nhan-vat-v4/scripts/test_engine.js   # soát engine
python build_zip.py                                          # tạo lại tao-nhan-vat-v4.zip, chạy sau mỗi lần sửa skill
```

## Giấy phép

MIT, xem [LICENSE](LICENSE).
