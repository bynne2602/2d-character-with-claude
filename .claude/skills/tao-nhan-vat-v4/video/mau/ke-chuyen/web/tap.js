// ===== Riêng của video này: nhân vật, đồ vật, cách đặt cảnh =====
// NV.* là nhân vật mẫu của skill (xem ảnh ở docs/nhan-vat). Vai của mình thì khai báo tương tự, nhớ đặt voice.
// Câu nào trong kb.txt mở đầu bằng [NA] thì nhân vật có voice: 'NA' tự mấp máy miệng.
const na = (x, y, s, t, o) => C(NV.NA, x, y, s, t, o);
const ba = (x, y, s, t, o) => C(NV.BANOI, x, y, s, t, { pose: 'idle', expr: 'normal', ...o });
const me = (x, y, s, t, o) => C(NV.HOA, x, y, s, t, { pose: 'idle', ...o });
const BANH = p('M-60 0Q-66 -46 0 -50Q66 -46 60 0z', '#e8b060', 7) + p('M-60 -12Q-30 6 0 -10T60 -12L62 2Q0 18 -62 2z', '#fff2d8', 6) + c_(0, -56, 11, '#d8402f', 5) + e_(0, 10, 88, 13, '#ffffff', 6);
// giường nhìn ngang, gầm giường tối; mat=1 thì có hai con mắt nhìn ra
const giuong = (mat, t) => {
  D(r_(120, 250, 46, 400, '#9a6238', 9, 12) + r_(1110, 330, 46, 320, '#9a6238', 9, 12) + r_(150, 470, 976, 170, '#231c30', 7, 4) + r_(150, 380, 976, 96, '#f7f3ea', 9, 22) + r_(330, 372, 796, 112, '#7a9ad8', 9, 22) + l('M380 430q60 -24 120 0t120 0t120 0t120 0t120 0', 6, '#5a7ab8'));
  if (mat) { const m = t % 2.6 < .14 ? .1 : 1; [560, 690].forEach(x => on(x, 560, 1, 0, () => D(e_(0, 0, 40, 30, '#fff3b0', 6) + e_(6, 2, 12, 18, K, 0)), 1, m)); }
};
