# Skill làm hoạt hình 2D bằng Claude

Tả bằng lời, Claude vẽ ra nhân vật hoạt hình 2D, giữ nhân vật giống hệt nhau ở mọi cảnh, rồi dựng thành video. Dùng được cho mọi thể loại: kể chuyện, học đường, gia đình, cổ tích, cổ trang, kinh dị, khoa học, thiếu nhi, giải thích kiến thức, Shorts.

![60 nhân vật và 12 côn trùng mẫu](docs/nhan-vat/tat-ca.png)

- **60 nhân vật mẫu và 12 côn trùng** dùng ngay hoặc sửa thành vai của bạn: [xem theo thể loại](#nhân-vật-mẫu)
- 19 kiểu tóc, 21 loại mũ và phụ kiện đầu, 5 khuôn mặt, 4 kiểu mắt, 6 dáng người, 17 trang phục, 4 hoạ tiết vải, áo choàng, khăn, râu, kính
- 14 biểu cảm (mỗi biểu cảm có bản mạnh cho thumbnail), 25 động tác tay
- Nhiều nhân vật nói chuyện với nhau, miệng khớp với giọng đọc
- Dựng video từ kịch bản: 23 kho bối cảnh, đồ vật, nhân vật, tiếng động, xuất MP4 ngang, dọc hoặc vuông

![Một nhân vật, nhiều biểu cảm và động tác](docs/nhan-vat/bang-bieu-cam.png)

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
python .claude/skills/tao-nhan-vat-v4/scripts/render_sheet.py .claude/skills/tao-nhan-vat-v4/examples/dan-moi.json -o out/sheet.png   # bảng chi tiết từng vai
python .claude/skills/tao-nhan-vat-v4/scripts/render_gallery.py -o out/nhan-vat   # ảnh dàn mẫu theo thể loại
```

Mở `demo/index.html` bằng trình duyệt để xem nhân vật chuyển động. Mọi tuỳ chọn nằm ở [`references/options.md`](.claude/skills/tao-nhan-vat-v4/references/options.md).

## Dựng video

![Bốn video mẫu](docs/video-mau.jpg)

Cần thêm [ffmpeg](https://ffmpeg.org/download.html). Nhờ Claude, ví dụ:

- *"Dùng skill nhân vật 2D, làm phim cổ tích 2 phút về cô phù thuỷ sợ bóng tối, có thoại."*
- *"Dùng skill nhân vật 2D, làm video giải thích vì sao trời xanh, có một cô giáo dẫn chuyện."*
- *"Dùng skill nhân vật 2D, làm Shorts dọc 30 giây: 3 kiểu người đi làm sáng thứ Hai."*

Hoặc tự chạy video mẫu khoảng 30 giây:

```bash
python .claude/skills/tao-nhan-vat-v4/video/dung.py moi thu-nghiem --mau ke-chuyen
cd thu-nghiem
python ../.claude/skills/tao-nhan-vat-v4/video/dung.py xuat
```

| `--mau` | Video mẫu | Hợp với |
| --- | --- | --- |
| `ke-chuyen` | Con quái vật dưới gầm giường | phim có cốt truyện và thoại, mọi thể loại |
| `giai-thich` | Vì sao muỗi thích đốt bạn? | kiến thức, khoa học, hướng dẫn |
| `shorts` | 3 kiểu học sinh khi quên làm bài tập | video dọc cho Shorts, TikTok, Reels |
| `doi-dau` | 1 Bà Ngoại vs 100 Zombie | hai phe, đám đông, bảng điểm |

Video ra ở `thu-nghiem/out/video.mp4`. Các mẫu chưa có giọng đọc: thu giọng, bỏ vào `vo/01.mp3`, `vo/02.mp3`, chạy lệnh `moc` rồi `xuat` lại là hình và khẩu hình tự khớp theo giọng.

- Cách làm từng bước: [`references/video.md`](.claude/skills/tao-nhan-vat-v4/references/video.md)
- Ảnh toàn bộ bối cảnh và đồ vật: [`docs/kho-hinh`](docs/kho-hinh)

## Nhân vật mẫu

Nói tên là Claude dùng được: *"lấy Phù thuỷ trong dàn mẫu, đổi áo sang đỏ"*. Khai báo của từng vai nằm trong [`examples/dan-nhan-vat.json`](.claude/skills/tao-nhan-vat-v4/examples/dan-nhan-vat.json).

### Học đường

![Học đường](docs/nhan-vat/hoc-duong.png)

### Gia đình

![Gia đình](docs/nhan-vat/gia-dinh.png)

### Nghề nghiệp

![Nghề nghiệp](docs/nhan-vat/nghe-nghiep.png)

### Công sở và mạng xã hội

![Công sở và mạng xã hội](docs/nhan-vat/cong-so.png)

### Cổ trang

![Cổ trang](docs/nhan-vat/co-trang.png)

### Cổ tích và phép thuật

![Cổ tích và phép thuật](docs/nhan-vat/co-tich.png)

### Phiêu lưu và sinh tồn

![Phiêu lưu và sinh tồn](docs/nhan-vat/phieu-luu.png)

### Vũ trụ và khoa học

![Vũ trụ và khoa học](docs/nhan-vat/vu-tru.png)

### Kinh dị và trinh thám

![Kinh dị và trinh thám](docs/nhan-vat/kinh-di.png)

### Thiếu nhi và thú hoá thân

![Thiếu nhi và thú hoá thân](docs/nhan-vat/thieu-nhi.png)

### Côn trùng

![Côn trùng](docs/nhan-vat/con-trung.png)

## Nâng cấp từ bản trước

Khai báo nhân vật cũ vẫn chạy và giữ phong cách cũ; muốn nét mới thì thêm `fine: true`. Hai thay đổi cần biết:

- `engine/pegflat.js` đã chuyển vào `.claude/skills/tao-nhan-vat-v4/engine/`. Trang nào đang nạp đường dẫn cũ thì sửa lại.
- Biểu cảm `sad` đã sửa hướng mí mắt (bản cũ trông như đang giận); mắt `lash` không còn đốm đen khi mí sụp.
- Gậy và đuốc đứng ra ngoài mặt; tay che mắt, che miệng, úp mặt được vẽ lại có ngón.

## Phát triển

```bash
node .claude/skills/tao-nhan-vat-v4/scripts/test_engine.js   # soát engine
python .claude/skills/tao-nhan-vat-v4/video/dung.py moi out/thu && python .claude/skills/tao-nhan-vat-v4/video/dung.py -d out/thu kiem   # soát bộ dựng video
python build_zip.py                                          # tạo lại tao-nhan-vat-v4.zip, chạy sau mỗi lần sửa skill
```

## Giấy phép

MIT, xem [LICENSE](LICENSE). Riêng phông chữ Baloo 2 (`video/web/baloo.ttf`) theo giấy phép SIL Open Font 1.1, xem `OFL.txt` cạnh file phông.
