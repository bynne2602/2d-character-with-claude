---
name: tao-nhan-vat-v4
description: Tạo, thiết kế, chỉnh nhân vật hoạt hình 2D và côn trùng hoạt hình theo phong cách "lật đật phẳng" (đầu tròn to, không cổ, không chân, không cánh tay, viền mực đều, màu phẳng), giữ nhân vật giống hệt nhau ở mọi cảnh, rồi xuất bảng nhân vật PNG để duyệt. Dùng mỗi khi người dùng muốn tạo nhân vật 2D, thêm vai, bảng biểu cảm, động tác tay, character sheet, vẽ côn trùng hay con vật hoạt hình, đặt nhân vật vào cảnh, làm nhân vật nói khớp giọng đọc, dựng video hoạt hình "1 vs 100", "A vs B", mô phỏng sinh tồn, đám đông, zombie, hoặc hỏi "nhân vật này nên trông thế nào", kể cả khi không nói chữ "skill".
---

# Tạo nhân vật lật đật phẳng

Nhân vật người vẽ bằng `flatChar(x, yChân, scale, khaiBáo)`, côn trùng bằng `flatBug(x, yĐất, scale, khaiBáo)`. Việc của skill là biến lời tả thành **một khai báo JS**, xuất bảng để người dùng duyệt, rồi dùng đúng khai báo đó ở mọi cảnh.

Không vẽ nhân vật bằng SVG tay: vẽ tay là nguồn gốc của việc nhân vật bị lệch giữa các cảnh. Thiếu kiểu tóc hay trang phục thì thêm vào engine thành tuỳ chọn dùng chung.

Thư mục skill dưới đây viết là `${CLAUDE_SKILL_DIR}` (nơi chứa file này). Nếu không được thay tự động, dùng đường dẫn thật của thư mục.

## Quy trình

### 1. Chốt nét nhận diện

Mỗi vai phải nhận ra được ở cỡ nhỏ chỉ qua dáng. Chọn cho từng vai:

- **Dáng người và khuôn mặt** (`build`, `face`): trẻ em, người béo, người vai rộng không được dùng chung một thân.
- **Tóc hoặc mũ**: tín hiệu nhận diện mạnh nhất, khác nhau giữa các vai.
- **Trang phục** hợp nghề và bối cảnh (`outfit`, `pattern`), màu tách khỏi vai bên cạnh và khỏi nền.
- **Một dấu hiệu riêng**: kính, râu, tàn nhang, khăn, kiểu mắt.
- **Biểu cảm mặc định** hợp tính cách, và đạo cụ nếu có.

Hai vai cùng cảnh nên khác nhau ít nhất ba mục trong năm mục trên.

### 2. Viết khai báo

Đọc `references/options.md` để tra giá trị. Nhân vật mới luôn bật `fine: true`:

```js
const NAM = { fine: true, hair: 'messy', hairC: '#3a2418', outfit: 'hoodie', shirt: '#4a7fb5', pants: '#34384a', marks: ['glasses'], seed: 4, voice: 'M' };
```

Nhân vật đã dùng trong video trước mà không có `fine` thì **giữ nguyên**, trừ khi người dùng muốn đổi. Bật `fine` làm mặt nhân vật khác đi thấy rõ.

### 3. Xuất bảng và tự soát

```bash
python ${CLAUDE_SKILL_DIR}/scripts/render_sheet.py nhan-vat/nam.json -o out/nam.png
```

Đưa được nhiều file hoặc cả thư mục. Mẫu: `examples/dan-moi.json` (sáu người, hai con bọ), `examples/chars.json` (ba vai kiểu cũ). Khai báo sai thì script dừng và chỉ chỗ sai. Cần `pip install playwright` và Chrome, Edge hoặc Chromium.

Mở PNG ra nhìn và soát **trước** khi đưa người dùng:

- [ ] Ở hàng cỡ thu nhỏ và nền tối vẫn phân biệt được các vai.
- [ ] Tóc và mũ không che mắt; phụ kiện không đè nhau.
- [ ] Biểu cảm nào cũng đọc ra được, kể cả khi đeo kính hoặc có râu.
- [ ] Không có cổ, chân, cánh tay; đáy thân chỉ gợn nhẹ.
- [ ] Màu áo không chìm vào nền sẽ dùng.

### 4. Lưu khi đã duyệt

Ghi khai báo vào `nhan-vat/<tên>.json` trong thư mục làm việc của người dùng, dạng `{ "name", "id", "def" }`. Lần sau đọc lại file này, không viết lại từ trí nhớ. Trả lời bằng: file PNG, khai báo, và một dòng về nét nhận diện của mỗi vai.

### 5. Đặt vào cảnh và video

Nạp `engine/pegflat.js` rồi `engine/flatbug.js` (chép sang thư mục dự án nếu cần), vẽ trong `<svg>`:

```js
const t = Math.floor(giây * 24) / 24;
const diễn = FLAT.act([{ at: 0, expr: 'normal' }, { at: 2.1, expr: 'surprised', pose: 'point' }], t);
svg.innerHTML = flatChar(400, 900, 1.2, { ...NAM, alive: true, ...diễn, mouth: FLAT.mouthAt(track, t) }) + flatBug(1100, 900, 1, { kind: 'scorpion', walk: true, t });
```

- Có giọng đọc: chạy `python ${CLAUDE_SKILL_DIR}/scripts/lipsync.py giong.wav -o giong.mouth.json` để có `track`. Chỉ cho nhân vật mấp máy khi chính họ nói; người dẫn chuyện ngoài hình thì không.
- Đổi biểu cảm hoặc động tác bằng `FLAT.act`, để không nhảy hình đột ngột.
- Vai đứng yên quá một giây thì bật `alive: true`.
- Thumbnail dùng `level: 2`.

### 6. Dựng cả video "A vs B"

Cần video hoàn chỉnh từ kịch bản (1 vs 100, hai phe, sinh tồn, có đám đông, bảng điểm, giọng đọc) thì đọc `references/video.md` và dùng `video/dung.py`: có sẵn 21 kho bối cảnh, đồ vật, nhân vật, khớp cảnh theo lời, tiếng động và lệnh xuất MP4. Không tự dựng lại từ đầu.

## Chuẩn hình

Đã duyệt qua nhiều vòng, đừng tự đổi:

| Hạng mục | Chuẩn | Vì sao |
| --- | --- | --- |
| Tỉ lệ | đầu 200 px, thân 1,1 đầu; đổi dáng qua `build`, đầu giữ nguyên | đầu to tạo chất chibi |
| Viền | 9 px, một màu mực `#17120f`, bo tròn | nét đều là chữ ký của phong cách |
| Cổ, chân, tay | không có; dải tối ở đáy thay chân | |
| Đáy thân | chỉ gợn khoảng 3 px | phẳng lì, tròn đều hay lồi lõm mạnh đều từng bị chê |
| Góc nhìn | ¾, mặt hướng phải; `flip` để quay trái | |
| Miệng | mặc định không vẽ; hiện theo biểu cảm hoặc khi nói | |
| Bàn tay | tròn méo nhẹ, có nét ngón cái; riêng động tác che mặt thì xoè ngón | tay tròn vo bị chê; che mặt không có ngón thì trông như đeo kính |
| Màu | phẳng. `fine` chỉ thêm mảng tối phẳng, không gradient | |
| Mặt vai chính | không dán băng cá nhân hay sticker | |

Người dùng muốn khác chuẩn (ví dụ thêm cánh tay) thì làm theo, nói rõ là đang lệch chuẩn và hỏi có đổi chuẩn chung không.

## Khi engine thiếu thứ cần

1. Thêm thành tuỳ chọn dùng chung trong `engine/pegflat.js` (`HAIR`, `hat()`, `body()`, `handShapes()`) hoặc một mục mới trong `KIND` của `engine/flatbug.js`. Giữ viền, màu phẳng.
2. Thêm tên vào danh sách `OPTS` hoặc `POSES` để phần soát lỗi nhận ra, và vào `references/options.md`.
3. Chạy `node ${CLAUDE_SKILL_DIR}/scripts/test_engine.js`, rồi xuất lại bảng của các vai đã duyệt để chắc không vai nào đổi hình.
