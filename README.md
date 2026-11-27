# 2d-character-with-claude

Bộ skill giúp **Claude Code** tạo nhân vật hoạt hình 2D theo một chuẩn cố định, style **"lật đật phẳng"**: đầu tròn to, không cổ, không chân, không cánh tay, viền mực đều, màu phẳng.

Bạn không cần biết vẽ. Bạn tả nhân vật bằng lời, Claude viết ra một dòng khai báo, rồi một hàm vẽ duy nhất (`flatChar`) vẽ nhân vật đó y hệt nhau ở mọi cảnh, mọi tập.

## Repo này giúp bạn

- **Nhân vật đồng nhất:** cùng một khai báo luôn ra cùng một nhân vật.
- **Không cần biết vẽ:** tả bằng lời, Claude tra bảng tuỳ chọn và viết khai báo.
- **Duyệt bằng mắt:** một lệnh xuất bảng nhân vật PNG gồm 6 biểu cảm và các động tác tay.
- **Claude nhớ lời chê:** `SKILL.md` ghi lại mọi quy tắc kèm lý do, nên lỗi cũ không lặp lại.
- **Tự soát:** checklist 6 dòng để Claude tự kiểm tra trước khi đưa bạn xem.

## Cấu trúc

```
2d-character-with-claude/
├── .claude/skills/tao-nhan-vat-v4/
│   ├── SKILL.md                # hướng dẫn cho Claude: bảng chuẩn, quy trình, checklist
│   ├── references/options.md   # mọi tuỳ chọn: tóc, biểu cảm, dấu hiệu, trang phục, động tác
│   ├── scripts/render_sheet.py # xuất bảng nhân vật ra PNG
│   └── examples/chars.json     # 3 nhân vật mẫu: Tôi, Thầy cúng, Cô bán hàng
├── engine/pegflat.js           # hàm vẽ flatChar(x, yChân, scale, khaiBáo)
└── demo/index.html             # trang demo: đi bộ, gật đầu, nói (mở bằng trình duyệt)
```

## Cài đặt

Cần: [Claude Code](https://claude.com/claude-code), Python 3.9+ và Chrome hoặc Edge.

```bash
git clone https://github.com/bynne2602/2d-character-with-claude.git
cd 2d-character-with-claude
pip install -r requirements.txt
```

Script tự dùng Edge hoặc Chrome có sẵn trên máy. Nếu báo không mở được trình duyệt, chạy thêm:

```bash
python -m playwright install chromium
```

**Dùng trong dự án có sẵn:** chép thư mục `.claude/skills/tao-nhan-vat-v4/` vào `.claude/skills/` của dự án, và chép `engine/pegflat.js` vào `engine/` ở gốc dự án. Script xuất bảng tự đi ngược lên các thư mục cha để tìm `engine/pegflat.js`.

## Dùng thử

**1. Xuất bảng nhân vật mẫu**

```bash
python .claude/skills/tao-nhan-vat-v4/scripts/render_sheet.py .claude/skills/tao-nhan-vat-v4/examples/chars.json -o out/sheet.png
```

Thêm `--poses lantern,point,think` để chọn động tác, `--html` để giữ file HTML.

**2. Nhờ Claude tạo nhân vật mới**

Mở Claude Code ở thư mục repo (`claude`) rồi nói bằng tiếng Việt, ví dụ:

> Tạo vai bác bảo vệ ca đêm, khoảng 60 tuổi, hay mệt, cầm đèn bão.

Skill tự bật khi bạn nhắc tới tạo nhân vật, thêm vai, bảng biểu cảm hay động tác tay. Claude sẽ trả về bảng nhân vật PNG, khai báo JS của từng vai, và một dòng giải thích nét nhận diện.

**3. Vẽ trong trang của bạn**

```html
<script src="engine/pegflat.js"></script>
<script>
  const TOI = { hair: 'topknot', hairC: '#3a2418', shirt: '#7a9a6a', pants: '#3a3a44',
                sash: '#b0573a', marks: ['freckles'], details: ['patch'], seed: 3 };
  const t = Math.floor(seconds * 24) / 24;   // khoá theo khung cho chuyển động kiểu vẽ tay
  svg.innerHTML = flatChar(300, 500, 0.8, Object.assign({}, TOI, { t, expr: 'happy', pose: 'wave' }));
</script>
```

Xem `demo/index.html` để có ví dụ chạy được ngay.

## Ghi chú

- Bước 4 trong `SKILL.md` (đưa vào `envs.js`, `episode.html`, `kit.js`, `cine.js`) mô tả cấu trúc dự án gốc. Nếu dự án của bạn khác, chỉ cần nạp `engine/pegflat.js` và gọi `flatChar`.
- Engine còn thiếu một số thứ (nón lá, khăn xếp, tóc hai bím, khăn quàng, cầm tiền, cầm dao). `SKILL.md` có hướng dẫn để Claude thêm chúng thành tuỳ chọn dùng chung.

## Giấy phép

MIT, xem file [LICENSE](LICENSE).
