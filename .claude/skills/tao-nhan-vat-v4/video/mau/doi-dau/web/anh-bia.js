// Ảnh bìa 1280x720: một hàm vẽ. Chữ to, để góc dưới phải trống vì YouTube đè thời lượng lên đó.
(t => {
  rays('#6a4590', '#5c3a80', t);
  Zs([[560, 560, 1300, 7, .7], [740, 520, 1330, 5, 1.05]], t, { flip: true });
  baSau(290, 860, 1.6, t, { expr: 'angry', level: 2 });
  G(NOI, 560, 560, 2.2, -14);
  T('1', 210, 150, 190, '#ffd0e8', { r: -4, sw: 32 }); T('VS', 560, 140, 120, '#fff', { sw: 26 }); T('100', 960, 160, 200, '#c8ff9a', { r: 3, sw: 32 });
})
