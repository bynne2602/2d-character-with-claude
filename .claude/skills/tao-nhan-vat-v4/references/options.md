# Tuỳ chọn khai báo

Nguồn sự thật là khối chú thích đầu `engine/pegflat.js` và `engine/flatbug.js`. `FLAT.check(khaiBáo)` trả về danh sách lỗi gõ sai kèm gợi ý.

Mục lục: [Nét vẽ](#nét-vẽ) · [Tóc và mũ](#tóc-và-mũ) · [Mặt](#mặt) · [Biểu cảm](#biểu-cảm) · [Thân và trang phục](#thân-và-trang-phục) · [Tay](#tay) · [Nói](#nói) · [Chuyển động](#chuyển-động) · [Côn trùng](#côn-trùng-flatbug)

## Nét vẽ

| Khoá | Giá trị |
| --- | --- |
| `fine` | `true`: mắt có tròng và đốm sáng, mũi, lông mày, má hồng, vệt sáng tóc, bóng tóc trên trán, mảng tối phẳng, nếp áo. **Dùng cho nhân vật mới.** Bỏ trống: nét phẳng như bản cũ |

## Tóc và mũ

| Khoá | Giá trị |
| --- | --- |
| `hair` (ngắn) | `short` · `sidePart` rẽ ngôi · `messy` rối · `spikyUp` dựng · `undercut` cạo bên · `crew` đầu đinh · `bowl` bát úp · `bald` hói hai bên · `none` |
| `hair` (dài, búi) | `bob` · `long` thẳng · `wavy` xoăn sóng · `curly` xoăn bông · `ponytail` · `braid` tết · `pigtails` hai bím · `twinBuns` hai búi · `bun` búi sau · `topknot` búi đỉnh · `ghostLong` tóc ma |
| `hairC` | màu hex; tóc bạc `#d8d4cc` |
| `hat` (+ `hatC`) | `nonla` · `khanxep` · `cap` lưỡi trai · `beanie` len · `straw` rơm · `safety` bảo hộ · `shako` lính cận vệ · `chef` đầu bếp · `police` · `pirate` · `knight` mũ giáp · `grad` tốt nghiệp · `tophat` chóp cao · `santa` · `wizard` phù thuỷ. Đội mũ thì búi trên đỉnh tự ẩn |
| `hat` không che tóc | `crown` vương miện · `catears` tai mèo, cáo (mặc định theo màu tóc) · `bunnyears` tai thỏ · `horns` sừng · `headphones` · `dome` mũ kính phi hành gia |
| `headband` | màu băng đô |

## Mặt

| Khoá | Giá trị |
| --- | --- |
| `face` | `round` (mặc định) · `oval` · `pointed` cằm nhọn · `square` hàm vuông · `chubby` má phính |
| `eyes` (+ `eyeC`) | `dot` chấm đen · `big` to có tròng · `lash` có mi (tự bỏ mi khi biểu cảm làm mí sụp) · `narrow` hẹp dài |
| `eyeSize` / `eyeGap` | 0.8–1.5 (mặc định 1) / khoảng cách hai mắt (mặc định 60) |
| `nose` | `none` · `dot` · `round` · `long` |
| `brows` | `none` · `thin` · `thick` |
| `blush` | `true` / `false` má hồng |
| `skin` | màu hex, mặc định `#f7d8c0` |
| `marks` | `freckles` · `stubble` · `wrinkles` · `mole` · `scar` · `glasses` tròn · `squareGlasses` · `sunglasses` · `earring` · `browsWhite` · `bandaid` (đừng dùng cho vai chính) |
| `beard` (+ `beardC`) / `mustache` (+ `mustacheC`) | `goatee` · `long` / `true` |

## Biểu cảm

`expr`: `normal` · `happy` · `angry` · `sad` · `surprised` · `scared` · `tired` · `closed` · `squeeze` nhắm tịt · `suspicious` nghi ngờ · `disgust` ghê · `smug` đắc ý · `cry` khóc to · `hollow` ma.

`level: 2` là bản mạnh, dành cho thumbnail và cao trào.

`mat` (+ `matOv`): chuỗi SVG tự vẽ thay cho cả khuôn mặt (lớp trên tóc), chỉ dùng cho thumbnail cần nét mặt đặc biệt.

## Thân và trang phục

| Khoá | Giá trị |
| --- | --- |
| `build` | `normal` · `child` · `slim` · `tall` · `stout` · `broad` vai rộng |
| `outfit` | `shirt` áo khoác mở cổ · `ao` cài chéo · `tee` · `blouse` phòng thí nghiệm · `hoodie` · `suit` vest · `sweater` len · `overalls` yếm (màu yếm = `pants`) · `puffer` áo phao · `student` đồng phục · `dress` váy xoè · `aodai` · `fur` áo da thú vắt vai (đốm = `patternC`) · `armor` giáp · `robe` áo thụng dài (vua, phù thuỷ, lễ phục) · `uniform` sắc phục có cà vạt, phù hiệu · `space` đồ du hành, robot |
| `shirt` / `pants` / `trim` | màu áo / quần / phần nhấn (ve áo, cà vạt, khăn quàng, viền váy tuỳ `outfit`) |
| `pattern` (+ `patternC`) | `stripes` · `plaid` · `dots` · `flowers` |
| `sash` / `scarf` / `cape` | màu đai lưng / khăn quàng cổ / áo choàng sau lưng |
| `ghost: true` | hồn ma: trong mờ, lơ lửng; đi với `hair: 'ghostLong'`, `expr: 'hollow'` |
| `details` | `patch` · `pocket` · `buttons` · `apron` · `strap` · `thocam` (+ `thocam: [nền, viền, hoa]`) · `plain` (áo thun không sọc, da thú không đốm) · `collar` cổ lông (+ `furC`) · `bone` vòng răng thú, `sash2` thắt lưng (chỉ với `fur`) |

## Tay

Chỉ hiện khi có `pose`.

| Nhóm | `pose` |
| --- | --- |
| Cầm đồ | `lantern` · `torch` · `staff` · `flashlight` · `hold` (+ `holdC`) · `magnifier` kính lúp · `tweezers` kẹp gắp · `money` · `knife` |
| Giao tiếp | `point` · `wave` · `beckon` · `stop` · `knock` |
| Cảm xúc | `think` · `scratch` · `facepalm` · `coverEyes` · `mouth` · `chest` · `clap` · `pray` · `shrug` · `cheer` · `hips` |

Ghép hợp: `coverEyes`/`mouth`/`chest` + `scared`; `facepalm` + `tired`; `think` + `suspicious`; `hips`/`stop` + `angry`; `cheer`/`clap`/`wave` + `happy`; `magnifier` + `surprised`; `tweezers` + `disgust`.

## Nói

| Cách | Khi nào dùng |
| --- | --- |
| `mouth: FLAT.mouthAt(track, t)` | có file giọng đọc: `track` tạo bằng `scripts/lipsync.py`. Khớp tiếng nhất |
| `talk: true` | chưa có giọng: miệng tự chạy |
| `voice: 'M'` + `FLAT.speaker = 'M'` | nhiều vai: đặt `FLAT.speaker` theo người đang nói (hoặc `{ voice: 'M', mouth: 'wide' }`), vai khác ngậm miệng |

Khẩu hình: `rest` · `small` · `mid` · `wide` · `round` · `teeth`. Nói được ở mọi biểu cảm; khoé miệng vẫn cong theo cảm xúc.

## Chuyển động

| Khoá | Ý nghĩa |
| --- | --- |
| `t` | giây, khoá theo khung: `Math.floor(sec * 24) / 24` |
| `FLAT.act([{ at: 0, expr: 'normal' }, { at: 2.1, expr: 'surprised', pose: 'point' }], t)` | đổi biểu cảm / động tác có lấy đà và bung (5 khung). Trộn kết quả vào khai báo |
| `alive: true` | thở nhẹ, thỉnh thoảng liếc mắt khi đứng yên |
| `walk` / `shiver` | đi bộ / run |
| `tilt` | xoay đầu (độ); tay đặt trên mặt nghiêng theo. Gật: `FLAT.MOTION.nod(t).tilt` |
| `look` / `blink` | lệch con ngươi (px) / ép nhắm hoặc mở |
| `flip` / `ghost` (+ `opacity`) | quay trái / ma lơ lửng |
| `seed` | số riêng cho mỗi vai, để không chớp mắt cùng lúc |

`FLAT.headY(khaiBáo)` = tâm đầu so với chân (đổi theo `build`); `FLAT.D` = 200; `FLAT.LW` = 9.

## Côn trùng (`flatBug`)

`flatBug(x, yMặtĐất, scale, { kind, … })`, đầu hướng phải, `flip: true` quay trái.

| Khoá | Giá trị |
| --- | --- |
| `kind` | `scorpion` bọ cạp · `bee` ong · `wasp` ong vò vẽ · `ant` kiến · `roach` gián · `fly` ruồi · `ladybug` bọ rùa · `spider` nhện · `mosquito` muỗi (+ `full: true` bụng no) · `beetle` bọ hung · `caterpillar` sâu · `butterfly` bướm |
| `expr` | `normal` · `happy` · `angry` · `scared` · `sad` · `sleepy` · `dead` nằm ngửa |
| `walk` / `fly` / `talk` | bước chân / vỗ cánh / nói |
| `queen` | đội vương miện |
| `color` / `color2` | màu chính / phụ |
| `look` · `tilt` · `seed` · `t` | như nhân vật |
