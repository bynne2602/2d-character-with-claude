# Tuỳ chọn khai báo `flatChar()` — engine/pegflat.js

Nguồn sự thật là khối chú thích đầu `engine/pegflat.js`; nếu hai nơi lệch nhau, tin engine và sửa lại file này.

## Đầu & tóc

| Khoá | Giá trị | Ghi chú |
| --- | --- | --- |
| `hair` | `topknot` búi + mái lởm chởm (nhân vật chính) · `short` · `crew` đầu đinh · `bowl` tóc bát úp · `bun` búi sau (nữ) · `ponytail` · `long` tóc dài thẳng · `ghostLong` tóc ma xơ xác · `bald` hói hai bên · `none` | `spiky` cũ tự đổi thành `short` |
| `hairC` | màu hex | tóc bạc người già: `#d8d4cc`, `#e2ded6` |
| `headband` | màu hex | khăn / băng đô ngang trán |
| `skin` | màu hex | mặc định `#f7d8c0` |

## Mặt

| Khoá | Giá trị |
| --- | --- |
| `expr` | **6 chuẩn**: `normal` · `happy` · `angry` · `sad` · `surprised` · `scared` — **phụ**: `tired` (mí sụp) · `closed` · `squeeze` (nhắm tịt "> <") · `hollow` (ma, hốc mắt đen). Tên cũ `calm`/`smile`/`stern` vẫn chạy |
| `marks` | `freckles` · `stubble` · `wrinkles` · `mole` · `scar` · `glasses` · `earring` · `browsWhite` (lông mày bạc) · `bandaid` (đừng dùng cho vai chính) |
| `beard` | `goatee` · `long` (+ `beardC`) |
| `mustache` | `true` (+ `mustacheC`) |
| `look` | lệch con ngươi (px), âm = nhìn trái |
| `blink` | `true` ép nhắm; mặc định tự chớp theo `seed` |
| `talk` | `true` bật miệng nói (hoặc dùng `voice`) |

## Thân & trang phục

| Khoá | Giá trị |
| --- | --- |
| `shirt` / `pants` | màu hex áo / dải quần ở đáy |
| `outfit` | `shirt` (mặc định: áo khoác mở cổ, ve sẫm, lộ áo trong) · `ao` (áo cài chéo, tự có đai sẫm) |
| `sash` | màu đai lưng thắt nút (áo `ao` có sẵn đai nếu bỏ trống) |
| `trim` | màu ve áo / viền cổ (mặc định = áo sẫm hơn) |
| `details` | `patch` miếng vá · `pocket` · `buttons` · `apron` tạp dề · `strap` dây đeo chéo · `thocam` dải thổ cẩm (+ `thocam: [nền, viền, hoa]`) |

## Tay (chỉ hiện khi có `pose`)

| Nhóm | `pose` |
| --- | --- |
| Cầm đồ | `lantern` đèn bão · `torch` đuốc · `staff` gậy · `hold` ôm hộp (+ `holdC`) · `flashlight` đèn pin cầm tay (ep11) |
| Giao tiếp | `point` chỉ · `wave` vẫy chào · `beckon` vẫy gọi · `stop` đưa tay chặn · `knock` gõ cửa |
| Cảm xúc | `think` chống cằm · `scratch` gãi đầu · `facepalm` úp mặt · `coverEyes` che mắt · `mouth` che miệng · `chest` ôm ngực · `clap` vỗ tay · `pray` chắp tay · `shrug` nhún vai · `cheer` ăn mừng · `hips` chống nạnh |

Gợi ý ghép biểu cảm: `coverEyes`/`mouth`/`chest` + `scared`; `facepalm` + `tired`; `scratch` + `sad`; `think` + `tired`; `hips`/`stop` + `angry`; `cheer`/`clap`/`wave` + `happy`; `pray` + `closed`.

## Chuyển động & khác

| Khoá | Ý nghĩa |
| --- | --- |
| `t` | thời gian (giây) — khoá theo 24 khung/giây |
| `walk` / `shiver` | đi bộ nhún 2 nhịp / run 5 khoá |
| `tilt` | xoay đầu quanh trục cổ (độ); gật đầu dùng `FLAT.MOTION.nod(t).tilt` |
| `flip` | quay mặt sang trái |
| `ghost` | ma: màu nhợt xanh, không quần, lơ lửng, không tay (+ `opacity`) |
| `seed` | số riêng cho mỗi vai |

## Hằng số `FLAT`

`FLAT.D` = 200 · `FLAT.LW` = 9 · `FLAT.HEAD_Y` = -308 (tâm đầu so với chân) · `FLAT.MOTION` · `FLAT.hairKinds` · `FLAT.hand(x, y, skin, rot, flip, scale)` vẽ riêng một bàn tay.
