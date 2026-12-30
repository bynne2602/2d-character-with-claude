// ===== Cảnh: cụm từ mở cảnh chép đúng nguyên văn trong kb.txt (bỏ phần [MÃ]), theo thứ tự =====
// t: giây từ đầu cảnh · d: độ dài cảnh · q('cụm từ'): giây cụm từ đó được đọc trong cảnh
const D_ = { tod: 'night' };
SH('Tối hôm đó', (t, d) => { cam(mv(t, 0, d, 1, 1.12), 560, 420); phongNgu(t, D_); na(480, 690, 1.05, t, { expr: 'angry', pose: 'hips' }); });
SH('Bà ơi, dưới gầm', (t, d, q) => { cam(1.05); phongNgu(t, D_); na(430, 760, 1.4, t, { expr: 'scared', pose: t > q('gầm giường') ? 'point' : 'idle' }); ba(980, 770, 1.35, t, { flip: true, expr: 'normal' }); });
SH('Vậy à', (t, d) => { cam(mv(t, 0, d, 1.02, 1.1), 860, 440); phongNgu(t, D_); na(400, 760, 1.3, t, { expr: 'scared', pose: 'coverEyes' }); ba(860, 780, 1.45, t, { flip: true, expr: 'smug', pose: 'hips' }); });
SH('Bà nội cúi xuống', (t, d) => { full('#4a4f7c'); D(`<rect y="640" width="1280" height="80" fill="#8a6a5a"/>` + l('M0 640H1280', 6)); giuong(t > .7, t); on(1010, 700, 1, -26, () => ba(0, 0, .95, t, { flip: true, expr: 'surprised', sh: 0 })); }, { sfx: [['tick', .7]] });
SH('Nó bảo nó cũng sợ', (t, d) => { full('#4a4f7c'); cam(mv(t, 0, d, 1.5, 1.7), 625, 540); giuong(1, t); });
SH('Vì trên giường', (t, d, q) => { cam(1.05); phongNgu(t, D_); ba(400, 780, 1.4, t, { expr: 'happy', pose: 'point' }); na(900, 760, 1.4, t, { flip: true, expr: t > q('không chịu ngủ') ? 'surprised' : 'normal', pose: 'idle' }); });
SH('Sáng hôm sau', (t, d) => { full('#cfd8f2'); D(`<rect y="640" width="1280" height="80" fill="#c9a07a"/>` + l('M0 640H1280', 6)); giuong(0, t); G(BANH, mv(t, .4, 1.4, 1020, 640), 690, .9); na(mv(t, .4, 1.4, 1190, 830), 710, 1, t, { flip: true, expr: 'happy', pose: 'hold' }); });
SH('Con để bánh', (t, d) => { phongNgu(t); me(420, 780, 1.4, t, { expr: 'suspicious', pose: 'hips' }); na(900, 770, 1.4, t, { flip: true, expr: 'normal', pose: 'idle' }); });
SH('Để nó biết', (t, d) => { cam(mv(t, 0, d, 1.1, 1.25), 760, 420); phongNgu(t); na(760, 790, 1.55, t, { flip: true, expr: 'happy', pose: 'chest' }); });
SH('Đến trưa', (t, d, q) => { full('#cfd8f2'); D(`<rect y="640" width="1280" height="80" fill="#c9a07a"/>` + l('M0 640H1280', 6)); giuong(0, t); const u = t > q('biến mất'); G(u ? e_(0, 10, 88, 13, '#ffffff', 6) + c_(-20, 4, 5, '#e8b060', 3) + c_(24, 2, 4, '#e8b060', 3) : BANH, 640, 690, .9); }, { sfx: [['ding', 'biến mất']] });
SH('Còn bà nội', (t, d) => { cam(mv(t, 0, d, 1, 1.15), 640, 420); phongKhach(t); ba(640, 790, 1.5, t, { expr: 'smug', pose: 'chest' }); for (let i = 0; i < 7; i++) { const u = (t * .8 + i / 7) % 1; D(c_(fl(600 + i * 16), fl(590 + u * 150), 5, '#e8b060', 3)); } });
