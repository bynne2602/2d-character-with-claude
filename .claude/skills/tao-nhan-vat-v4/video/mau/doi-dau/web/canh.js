// ===== Cảnh: cụm từ mở cảnh phải chép đúng nguyên văn trong kb.txt, theo thứ tự =====
// t: giây từ đầu cảnh · d: độ dài cảnh · q('cụm từ'): giây cụm từ đó được đọc trong cảnh
SH('Một trăm con zombie', (t, d) => { cam(mv(t, 0, d, 1.15, 1), 640, 500); steppe(t, { tod: 'dusk' }); Zs([[560, 40, 1240, 16, .42], [640, 0, 1280, 12, .56], [730, 20, 1260, 9, .74]], t); ov(() => TB('100 ZOMBIE', 200, 120, t, .1)); }, { h: 0, sfx: [['rumble', .2]] });
SH('đang đi về', (t, d) => { villg(t); for (let i = 0; i < 6; i++) zom(i, lerp(-260, 200, t / d) + i * 95, 720 - (i % 2) * 24, .8, t); }, { h: 0 });
SH('Và người duy nhất', (t, d, q) => { nen(t); baSau(400, 790, 1.45, t, { expr: 'normal' }); label('BÀ SÁU', 900, 260, '#a04a78', 92, { k: pop(t, q('bà Sáu')) }); label('70 TUỔI', 900, 400, '#24406a', 60, { k: pop(t, q('bảy mươi')) }); }, { h: 0 });
SH('Bà không có súng', t => { nen(t, '#5a6ab0', '#5060a4'); baSau(640, 790, 1.45, t, { expr: 'tired', pose: 'shrug' }); }, { h: 0 });
SH('Bà có một', (t, d, q) => { nen(t); baSau(420, 790, 1.45, t, { expr: 'smug' }); G(NOI, 900, 420, 3 * pop(t, q('cái nồi')), 5 * sin(t * 6)); }, { h: 0, sfx: [['boong', 'cái nồi']] });
SH('Đêm đầu tiên', (t, d, q) => { const g = q('gõ nồi'), k = t > g ? abs(sin((t - g) * 9)) : 0; steppe(t, { tod: 'night' }); baSau(420, 760, 1.3, t, { expr: 'angry', _bob: k * 10 }); G(NOI, 700, 470, 1.7, 8 * k); if (t > g) T('BOONG!', 960, 330, 110, '#ffd62e', { k: 1 + .12 * k, r: -6 }); }, { day: 'ĐÊM 1', sc: [1, 100], sfx: [['boong', 'gõ nồi']] });
SH('Cả đám zombie', (t, d, q) => { const f = t > .5; steppe(t, { tod: 'night' }); Zs([[600, 40, 1240, 12, .5], [720, 40, 1240, 8, .8]], t, { a: 'still', flip: f }); if (t > q('tiếng động')) TB('ĐI THEO TIẾNG ĐỘNG', 220, 84, t, q('tiếng động')); });
SH('Bà quăng', (t, d) => { const u = sg(t, .3, 1.5); steppe(t, { tod: 'night' }); baSau(260, 760, 1.2, t, { expr: 'happy', pose: 'cheer' }); G(NOI, lerp(380, 1180, u), 420 - 260 * sin(PI * u), 1.2, 540 * u); }, { sfx: [['whoosh', .3]] });
SH('và một trăm con zombie lội', (t, d) => { riverX(t); Zs([[560, 200, 1240, 10, .5], [660, 100, 1240, 7, .72]], t, { v: 40 }); tint('#7a82c4', .7); }, { sfx: [['water', .3]] });
SH('Sáng hôm sau', (t, d) => { villg(t); crowd(true, [[640, 160, 1120, 8, .6]], t, { a: 'jump', ex: 'happy' }); confetti(t); }, { day: 'NGÀY 2', sc: [1, 0], sfx: [['cheer', .3]] });
SH('Bà Sáu chỉ tiếc', (t, d) => { cam(mv(t, 0, d, 1, 1.12), 640, 420); nen(t, '#5a6ab0', '#5060a4'); baSau(640, 790, 1.45, t, { expr: 'sad' }); });
SH('Cái nồi', t => { nen(t, '#5a6ab0', '#5060a4'); baSau(400, 790, 1.45, t, { expr: 'cry' }); think(890, 300, 210, 150, pop(t, .1), () => G(NOI, 0, 20, 1.8), -1); }, { sfx: [['off', .1]] });
