---
name: tao-nhan-vat-v4
description: Tạo / thiết kế / chỉnh nhân vật hoạt hình theo chuẩn style v4 "lật đật phẳng" của dự án (không cổ, không chân, không cánh tay, đầu tròn to, viền mực đều, màu phẳng) bằng engine/pegflat.js flatChar(), rồi xuất bảng nhân vật PNG để duyệt. Dùng skill này mỗi khi người dùng nhắc tới tạo nhân vật mới, thêm vai cho tập mới, vẽ lại / chuẩn hóa nhân vật cũ sang style mới, khai báo nhân vật trong envs.js, bảng biểu cảm, động tác tay, character sheet, hoặc hỏi "nhân vật này nên trông thế nào" — kể cả khi không nói chữ "skill" hay "v4".
---

# Tạo nhân vật chuẩn style v4 (lật đật phẳng)

Mọi nhân vật dáng người trong dự án được vẽ bằng **một hàm duy nhất** `flatChar(x, yChân, scale, khaiBáo)` trong `engine/pegflat.js`. Việc của skill là biến mô tả nhân vật (tên, tuổi, tính cách, vai trò trong truyện) thành **một khai báo JS** đúng chuẩn, xuất bảng nhân vật để người dùng duyệt, rồi đưa vào `envs.js` của tập.

Không vẽ nhân vật bằng SVG tay hay sửa hình trong engine chỉ để phục vụ một nhân vật — nếu thiếu kiểu tóc / phụ kiện thì thêm vào engine thành tuỳ chọn dùng chung (xem mục "Khi engine thiếu thứ cần").

## Chuẩn hình (đã được duyệt qua nhiều vòng — đừng tự đổi)

| Hạng mục | Chuẩn | Vì sao |
| --- | --- | --- |
| Tỉ lệ | đầu = D (200 px), thân = 1,1 D, tổng cao ≈ 2,2 D | đầu to là thứ tạo chất chibi; thân dài hơn trông như người que |
| Viền | 0,045 D ≈ 9 px, một màu mực `#17120f`, bo tròn | nét đều là chữ ký của style; nét run đã bị bỏ |
| Cổ / chân / tay | không cổ, không chân, không cánh tay | đầu đặt thẳng lên thân; dải quần tối ở đáy thay chân |
| Đáy thân | mép trên dải quần thẳng, mép đáy **chỉ hơi gợn ~3 px** | từng bị chê: đáy phẳng lì, đáy bo tròn đều, và đáy lồi lõm mạnh ("quá lố") |
| Góc nhìn | ¾, mặt hướng phải; `flip: true` để quay trái | |
| Miệng | mặc định không vẽ; chỉ hiện theo biểu cảm hoặc khi `talk` | mặt trống miệng cho cảm giác lạnh, hợp truyện ma |
| Tóc | tóc + đầu một khối viền liền, **đối xứng hai bên** | từng bị chê: tóc lệch một bên |
| Bàn tay | khối tròn **méo nhẹ** + một nét ngón cái ngắn, viền 5,5 px; chỉ hiện khi có `pose` | tay tròn vo và tay "củ khoai" y mẫu đều bị chê |
| Màu | phẳng, không đổ bóng; quầng sáng (đèn, đuốc) nằm **sau** nhân vật | |
| Mặt | không dán băng cá nhân / sticker lên mặt nhân vật chính | đã yêu cầu bỏ |

## Quy trình

### 1. Chốt "nét nhận diện" trước khi viết khai báo

Mỗi nhân vật cần nhận ra được ở cỡ nhỏ chỉ qua dáng — hài hước, không bôi xấu. Với từng vai, chọn:

- **Tóc + màu tóc** (khác nhau giữa các vai chính/phụ — đây là tín hiệu nhận diện mạnh nhất).
- **Ít nhất một dấu hiệu riêng**: `marks` (tàn nhang, râu lún phún, nếp nhăn, nốt ruồi, kính, khuyên tai…) hoặc `details` / `sash` / `trim` của trang phục.
- **Bảng màu áo** tách khỏi các vai đứng cạnh trong cùng cảnh, và tách khỏi nền (truyện ma nhiều cảnh đêm → áo đừng quá tối nếu là vai chính).
- **Biểu cảm mặc định** (`expr`) hợp tính cách: người già mệt mỏi `tired`, kẻ xấu `angry`, trẻ con `happy`…
- **Đạo cụ đặc trưng** nếu có (đèn bão, gậy, đuốc → `pose`).

Quần chúng mới được dùng chung khuôn qua hàm sinh `(k) => ({…})`; vai có tên thì không.

### 2. Viết khai báo

Đầy đủ tuỳ chọn ở `references/options.md` — đọc khi cần tra giá trị. Mẫu nhân vật chính đã duyệt:

```js
const TOI = { hair: 'topknot', hairC: '#3a2418', shirt: '#7a9a6a', pants: '#3a3a44', sash: '#b0573a',
              marks: ['freckles'], details: ['patch'], seed: 3, voice: 'M' };
```

- `seed` khác nhau cho mỗi vai (lệch nhịp chớp mắt, lún phún râu).
- `voice: 'M' | 'F'` nếu vai có thoại — engine tự bật `talk` khi đúng giọng đang nói.
- Không cần `peg: true` cho engine v4; giữ lại cũng không hại nếu tập cũ còn dùng `an()`.

### 3. Xuất bảng nhân vật và tự soát

```bash
python .claude/skills/tao-nhan-vat-v4/scripts/render_sheet.py chars.json -o out/sheet.png
```

Mẫu sẵn: `.claude/skills/tao-nhan-vat-v4/examples/chars.json` (Tôi, Thầy cúng, Cô bán hàng). `chars.json` là một mảng `[{ "name": "Tôi", "def": { …khai báo… } }, …]` (hoặc một object đơn). Script dựng HTML dùng chính `engine/pegflat.js`, chụp PNG gồm: dàn nhân vật đứng cạnh nhau, 6 biểu cảm chuẩn, và các động tác tay tiêu biểu cho từng vai. Thêm `--poses lantern,point,think` để chọn động tác, `--html` để giữ lại file HTML xem trong trình duyệt.

Mở PNG ra nhìn (Read tool) và soát theo danh sách dưới **trước** khi đưa cho người dùng — người dùng đã phải sửa đi sửa lại nhiều chi tiết nhỏ, nên tự bắt lỗi trước là tôn trọng thời gian của họ:

- [ ] Tóc đối xứng, không lệch một bên; không che mất mắt.
- [ ] Không có cổ, chân, cánh tay; đáy thân chỉ gợn nhẹ.
- [ ] Các vai đứng cạnh nhau phân biệt được ngay qua tóc + màu áo.
- [ ] Ký hiệu cảm xúc (gân giận, vạch sợ cạnh tai, mồ hôi) không bị tóc che.
- [ ] Tay chỉ xuất hiện khi có `pose`, không tròn vo, không to quá.
- [ ] Không có băng dán / sticker trên mặt nhân vật chính.

### 4. Đưa vào tập

Thêm khai báo vào `episodes/<tập>/envs.js`, nạp `engine/pegflat.js` trong `episode.html` (sau `kit.js`), và vẽ bằng `flatChar(x, yChân, scale, Object.assign({}, KHAI_BÁO, { t, expr, pose, … }))`. Với máy quay bám nhân vật, tâm đầu nằm ở `FLAT.HEAD_Y` (= -308) so với chân — cao hơn peg cũ (-244), nên phải cập nhật điểm neo `ANCH` trong `cine.js` nếu chuyển tập cũ sang.

Trả lời người dùng bằng: bảng nhân vật (gửi file PNG), khai báo JS của từng vai, và một dòng giải thích nét nhận diện của mỗi vai.

## Chuyển động chuẩn (24 khung/giây)

| Động tác | Cách bật | Nhịp |
| --- | --- | --- |
| Đi bộ | `walk: true` | 20 khung/chu kỳ, thân nhún 2 nhịp, hơi nghiêng người, trượt ngang |
| Gật đầu | `tilt: FLAT.MOTION.nod(t).tilt` | 20° quanh trục cổ, mỗi nhịp giữ 3 khung |
| Run rẩy | `shiver: true` | 5 khoá, cách 2 khung, giữ cứng |

Khoá thời gian theo khung trước khi truyền `t` (`t = Math.floor(sec * 24) / 24`) để chuyển động giật nhịp kiểu hoạt hình vẽ tay, không trơn kiểu tween.

## Khi engine thiếu thứ cần

Chưa có trong v4: nón lá (`hat`), khăn xếp (`khan`), tóc hai bím (`pigtails`), khăn quàng (`scarf`), bút chì giắt tai, động tác cầm tiền / cầm dao. Khi một vai cần những thứ này:

1. Thêm vào `engine/pegflat.js` thành tuỳ chọn dùng chung (vào bảng `HAIR`, nhánh `head()`, `body()` hoặc `hands()`), giữ đúng viền 9 px / màu phẳng / đối xứng.
2. Ghi tên tuỳ chọn mới vào khối chú thích đầu file và vào `references/options.md`.
3. Xuất lại bảng nhân vật để kiểm tra phụ kiện mới không phá các vai khác.

Nếu yêu cầu của người dùng mâu thuẫn với bảng chuẩn ở trên (ví dụ muốn thêm cánh tay), làm theo họ — nhưng nói rõ là đang lệch chuẩn và hỏi có muốn cập nhật chuẩn chung không.
