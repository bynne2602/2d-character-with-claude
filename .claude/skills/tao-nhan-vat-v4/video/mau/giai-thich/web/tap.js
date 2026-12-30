// ===== Riêng của video này. NV.* là nhân vật mẫu, xem ảnh ở docs/nhan-vat =====
const lan = (x, y, s, t, o) => C(NV.LAN, x, y, s, t, { pose: 'idle', expr: 'normal', ...o });
const minh = (x, y, s, t, o) => C(NV.MINH, x, y, s, t, { pose: 'idle', expr: 'normal', ...o });
const muoi = (x, y, s, t, o) => conTrung('mosquito', x, y + 10 * sin(t * 7), s, t, { fly: true, ...o });
const nen = (t, a = '#cfeadf', b = '#c2e2d5') => rays(a, b, t);
const HOA = l('M0 0V130', 12) + l('M0 0V130', 5, '#5aa860') + [0, 60, 120, 180, 240, 300].map(a => e_(fl(Math.cos(a / 57.3) * 40), fl(Math.sin(a / 57.3) * 40), 28, 28, '#ff9ab8', 6)).join('') + c_(0, 0, 24, '#f2c230', 6);
const TRUNG = [0, 1, 2, 3, 4].map(i => e_(i * 34 - 68, (i % 2) * 12, 15, 24, '#fff7e0', 5)).join('');
// ô số thứ tự + tên mục
const muc = (n, chu, t, mau) => { on(120, 110, pop(t, .05), 0, () => { D(c_(0, 0, 58, mau, 8)); T(n, 0, 24, 70, '#fff', { sw: 0 }); }); T(chu, 205, 136, 70, '#17120f', { al: 'left', sw: 0, k: pop(t, .15) }); };
