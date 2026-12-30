// ===== Video dọc 720x1280. Bối cảnh trong kho vẽ cho khung ngang nên đặt trong nenNgang(() => ..., chỗ muốn thấy) =====
// Chừa khoảng 200 ở đáy và 110 bên phải: Shorts, TikTok đè nút và tên kênh lên đó.
const v = (ten, x, y, s, t, o) => C(NV[ten], x, y, s, t, { pose: 'idle', expr: 'normal', ...o });
const lop = (t, x = 640) => nenNgang(() => lopHoc(t), x);
const kieu = (n, chu, mau, t) => { on(360, 250, pop(t, .05), -4, () => { D(r_(-150, -70, 300, 120, mau, 8, 26)); T('KIỂU ' + n, 0, 20, 72, '#fff', { sw: 0 }); }); TB(chu, 430, 110, t, .5, '#ffd62e', -3); };
const VO = r_(-60, -78, 120, 156, '#4a8fd0', 7, 8) + r_(-38, -50, 76, 34, '#fff', 4, 4) + l('M-42 -78V78', 5);
