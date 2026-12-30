# Dựng video "A vs B" (mô phỏng sinh tồn)

Bộ dựng nằm ở `${CLAUDE_SKILL_DIR}/video/`. Lời đọc quyết định nhịp: mỗi cảnh mở đúng lúc một cụm từ được đọc lên. Hình vẽ bằng mã nên nhân vật giống hệt nhau từ đầu đến cuối, dựng lại lúc nào cũng ra đúng video cũ.

Cần Python 3.9+, `ffmpeg`, `pip install playwright numpy scipy`, và Chrome, Edge hoặc `python -m playwright install chromium`.

Dưới đây `dung.py` là `python ${CLAUDE_SKILL_DIR}/video/dung.py`, chạy trong thư mục dự án. Chạy `dung.py -h` để xem mọi lệnh.

## Thứ tự làm

1. **`dung.py moi ten-tap`** tạo dự án có sẵn video mẫu 30 giây. Đọc `web/tap.js` và `web/canh.js` của mẫu trước khi viết, rồi thay bằng nội dung mới.
2. **`kb.txt`**: mục `#01`, `#02`…, mỗi dòng là một đoạn. Số viết bằng chữ để giọng đọc đúng. `dung.py kich-ban` ước lượng thời lượng. Đưa người dùng duyệt kịch bản trước khi dựng, trừ khi họ bảo làm luôn.
3. **Giọng**, chọn một:
   - Tự thu hoặc dùng công cụ bất kỳ: lưu mỗi mục thành `vo/01.mp3` (hoặc `.wav`, `.m4a`), rồi `dung.py moc` để dò mốc chữ.
   - Vbee: đặt biến môi trường `VBEE_TOKEN`, `VBEE_APP_ID`, `VBEE_VOICE_ID`, rồi `dung.py giong`. Có tính phí theo ký tự; mục đã có tiếng thì không đọc lại. Không ghi khoá vào file nào của dự án.
   - Chưa có giọng: bỏ qua bước này, bộ dựng tự dùng nhịp nháp không tiếng để làm hình trước.
   - `dung.py nghe-lai` cho máy nghe và chỉ ra chỗ đọc sai, mốc lệch (thêm `--sua` để tự dời mốc). Lệch một từ đồng âm thường là máy nghe nhầm; lệch cả cụm mới cần đọc lại.
4. **`dung.py khop`** in thời lượng thật. Chạy lại mỗi khi đổi lời, giọng hoặc `cau-hinh.json`.
5. **`web/tap.js`**: bảng điểm, nhân vật, đám đông, đồ vật riêng. **`web/canh.js`**: các cảnh.
6. **`dung.py kiem`** rồi **`dung.py xem`**. Mở từng ảnh `out/xem-*.jpg` ra nhìn, sửa, xem lại. `dung.py chup "Cụm mở cảnh:.5"` để soi kỹ một cảnh.
7. **`dung.py anh-bia`** (sửa `web/anh-bia.js`), **`dung.py xuat`** ra `out/video.mp4`, 1920x1080.

## Viết cảnh

```js
SH('cụm từ mở cảnh', (t, d, q) => { … }, { h: 0, day: 'NGÀY 2', sc: [1, 100], sfx: [['hit', 'cụm từ']] });
```

- Cụm mở cảnh chép **đúng nguyên văn** trong `kb.txt`, các cảnh theo đúng thứ tự lời. Cụm phải đủ dài để không trùng chỗ khác phía trước nó.
- `t` giây từ đầu cảnh · `d` độ dài cảnh · `q('cụm từ')` giây mà cụm đó được đọc, phải nằm trong cảnh.

| Tuỳ chọn | Ý nghĩa |
| --- | --- |
| `h: 0` | ẩn bảng điểm |
| `day` | chữ ở giữa bảng điểm, giữ đến khi đổi |
| `sc: [a, b]` | điểm mới của hai phe, số chạy từ điểm cũ; `'?'` để giấu. `scT` là giây bắt đầu chạy |
| `sz` | giá trị `SZ` từ cảnh này trở đi (`day`, `snow`, `late`…), kho hình đổi áo quần và cảnh vật theo |
| `sfx` | `[tên, giây hoặc 'cụm từ', lệch]`; danh sách tên ở cuối `am_thanh.py`, hoặc bỏ file vào `tieng/ten.wav` |

Cảnh tua ngược: `SH('@rewind', fn, { moc: 'Quay lại ngày đầu' })`, bắt đầu 1,75 giây trước cụm trong `moc`.

### Hàm hay dùng

Khung hình tính theo 1280x720, gốc ở góc trên trái. Nhân vật đặt theo **chân**; cỡ 1,45 là cận nửa người với chân ở khoảng y = 790.

| Nhóm | Hàm |
| --- | --- |
| Nhân vật | `C(khaiBáo, x, y, cỡ, t, {expr, pose, flip, talk, level, tilt})`; thêm `_bob` nhấc lên, `_rot` nghiêng, `_run: 2` chạy, `_shv: 1` run |
| Đám đông | `crowd(phe, [[y, x0, x1, số người, cỡ], …], t, {a, ex, ps, flip, fn})`; `a`: `idle` `walk` `run` `jump` `shiver` `still`. Hàng xa viết trước. Một người: `M(phe, k, x, y, cỡ, {expr})` |
| Zombie | `Zs(hàng, t, {a, v})` đám đông, `zom(k, x, y, cỡ, t)` một con, `zxa(t, y, x0, x1, n, cỡ)` bóng ở xa |
| Đặt hình | `G(HÌNH, x, y, cỡ, xoay)` cho chuỗi hình; `on(x, y, cỡ, xoay, () => …)` cho hàm vẽ |
| Vẽ mới | `p(đường, màu, viền)` · `l(đường, nét, màu)` · `f(đường, màu)` · `c_(x, y, r, màu)` · `e_(x, y, rx, ry, màu)` · `r_(x, y, w, h, màu, viền, bo)` trả về chuỗi; `D(chuỗi)` để vẽ ngay |
| Chữ | `TB(chữ, y, cỡ, t, giây, màu)` giữa hình · `TX(chữ, x, y, cỡ, t, giây, màu)` · `label(chữ, x, y, nền, cỡ, {k})` · `bubble(['dòng 1', 'dòng 2'], x, y, {k, sz})` · `say([...], x, y, t, giây)` |
| Thời gian | `pop(t, giây)` bật ra · `sg(t, a, b)` chạy 0 đến 1 · `mv(t, a, b, từ, đến)` · `lerp` · `io` · `eo` |
| Máy quay | `cam(phóng, x, y)` gọi đầu cảnh; `ov(() => …)` vẽ lớp không bị máy quay ảnh hưởng; `shake(t, độ)` |
| Ánh sáng | `tint(màu, độ)` phủ tối · `glow(x, y, r)` · `rays(màu1, màu2, t)` nền tia · `confetti(t)` |

Hình nhiều chi tiết mà đứng yên thì để toạ độ là số nguyên (`Math.floor`), để bộ nhớ đệm dùng lại được.

## Kho hình

`dung.py kho` liệt kê, `dung.py kho sa-mac` ra ảnh có tên từng hình. Ảnh của cả kho cũng nằm trong thư mục `docs/kho-hinh` trên GitHub. **Xem ảnh rồi hãy chọn tên hàm**, đừng đoán.

Trong ảnh: ô lớn là bối cảnh, gọi `ten(t, {tod: 'night'})` (`tod`: `day` `noon` `dusk` `dawn` `night` `storm`, tuỳ bối cảnh có hỗ trợ hay không); tên có `ƒ` gọi `ten(x, y, cỡ, t)`; tên có `☺` là khai báo người, vẽ bằng `C(TÊN, …)`; còn lại vẽ bằng `G(TÊN, …)`.

| Kho | Có gì |
| --- | --- |
| `do-vat` · `bien-rung` · `vai-mau` · `chu-to` | dùng chung cho mọi tập |
| `thao-nguyen` · `bang-ha` · `rung-mua` · `rung-thong` · `rung-suoi` · `sa-mac` | hoang dã |
| `lang-chai` · `dao-lua` · `nha-san` · `mat-trang-day-bien` | đảo, núi, vũ trụ, biển sâu |
| `thanh-pho-lang-que` · `thanh-pho-bo-hoang` · `van-phong` · `cong-truong` · `doanh-trai-san-khau` | có người ở |
| `robot` · `zombie` | phe đặc biệt |

- **Tên trùng**: tên chỉ có ở một kho thì gọi thẳng. Tên có ở nhiều kho (`spl`, `diem`, `doi`, `rg`, `dinh`, `cong`…) phải lấy rõ: `const { rg } = KhoHinh['thanh-pho-lang-que'];`. Khai báo lại một tên trong `tap.js` thì chỉ tập đó đổi.
- **Đám đông**: `pdef = KhoHinh['cong-truong'].damDong;` mượn dáng có sẵn, hoặc viết `pdef = (old, k) => ({ hair, shirt, … })`. `k` là số thứ tự, dùng `k % n` để chia kiểu, không dùng số ngẫu nhiên.
- Tên người trong kho (`zTHI`, `vy`…) là vai mẫu. Tập mới nên tự tạo vai theo quy trình của skill.

## Kinh nghiệm nội dung

- Hook trong 10 giây đầu: nói ngay ai đấu ai, điều kiện khắc nghiệt, một hình ảnh bất ngờ. Giấu kết quả ở tiêu đề và ảnh bìa.
- 5–6 nhân vật có tên, mỗi người một tật riêng lặp lại suốt video. Chi tiết khoa học phải tra nguồn.
- Hình minh hoạ đúng câu đang đọc. Mỗi cảnh 2–4 giây, quá 7 giây thì tách; video 7 phút khoảng 170–190 cảnh, chia thành `canh1.js`, `canh2.js` (thêm dòng nạp trong `web/trang.html`).
- Tiếng động chỉ ở khoảnh khắc chính, khoảng 15 tiếng cho 7 phút. Bỏ bớt bằng `bo_tieng: [số thứ tự]`.
- Yêu cầu của người đặt hàng ("không ai chết", "không loại ai") là cho người viết, không đưa vào lời đọc hay hình.
- Góc dưới trái có câu cảnh báo hư cấu mờ. Đổi hoặc tắt trong `tap.js`: `window.CANH_BAO = ['Câu khác'];` hoặc `[]`.
- Ảnh bìa: số hai bên thật to, hai phe đối mặt, biểu cảm `level: 2`, để trống góc dưới phải.

## `cau-hinh.json`

| Khoá | Mặc định | Ý nghĩa |
| --- | --- | --- |
| `toc_do` | 1.0 | tốc độ giọng |
| `nghi` | `{}` | nghỉ thêm sau đoạn, `"01_2": 0.8` là mục 01, đoạn 2 đếm từ 0 |
| `nghi_doan` / `nghi_muc` | 0.22 / 0.75 | nghỉ mặc định giữa đoạn / cuối mục (giây) |
| `bo_tieng` / `do_to_tieng` | `[]` / 1.0 | bỏ tiếng động theo số thứ tự / độ to tiếng động |
| `do_to` | -16 | độ to cả video (LUFS) |
| `fps` / `crf` | 24 / 18 | khung hình mỗi giây / độ nén, số lớn thì file nhỏ hơn |
