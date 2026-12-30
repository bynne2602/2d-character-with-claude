// =========================================================
//  PEG FLAT (v4) — chuẩn style nhân vật: lật đật phẳng, nét mực đều, không cổ / không chân / không cánh tay.
//
//  Đơn vị chuẩn: D = đường kính đầu = 200.
//    viền      = 0,045 D  (đầu 200 px -> viền 9 px), bo tròn, một màu mực
//    thân      = 1,1 D    (hình lật đật, hơi loe xuống, dải tối sát đất thay cho chân)
//    tổng cao  = 2,2 D    (tính tới đỉnh tóc; mũ / chỏm búi là phụ kiện cộng thêm)
//    góc nhìn  = 3/4, mặt hướng phải (flip: true để quay trái)
//    miệng     = mặc định KHÔNG vẽ; chỉ hiện theo biểu cảm hoặc khi đang nói
//    bàn tay   = tròn méo nhẹ + nét ngón cái ngắn, viền 5,5 px, chỉ hiện khi thao tác (pose)
//    tóc + đầu = một khối, viền liền một mạch
//    màu       = phẳng, không đổ bóng, không rung nét
//
//  flatChar(x, y(chân), sc, o)  — nhận cùng kiểu khai báo với pegChar() cũ:
//    o.hair : topknot | short | crew | bowl | bun | ponytail | long | ghostLong | bald | none  (+ hairC, headband)
//    o.expr : normal | happy | angry | sad | surprised | scared  (+ tired | closed | hollow | squeeze = nhắm tịt "> <")
//             tên cũ vẫn dùng được: calm, smile, stern
//    o.marks: freckles | bandaid | stubble | wrinkles | mole | scar | glasses | earring | browsWhite
//    o.beard: goatee | long ; o.mustache
//    o.outfit: shirt (mặc định, áo khoác mở cổ) | ao (cài chéo) ; o.sash: màu đai lưng ; o.trim: màu ve/viền cổ
//    o.details: patch | pocket | buttons | apron | strap | thocam
//    o.pose : idle | lantern | torch | staff | point | wave | mouth | chest
//             think | scratch | facepalm | coverEyes | clap | pray | shrug | cheer | stop | knock | beckon | hips | hold | flashlight
//    o.walk, o.shiver, o.tilt (độ, quanh trục cổ), o.look, o.blink, o.talk, o.flip, o.ghost, o.t
//
//  Thêm ở v4.1 (khai báo cũ vẫn chạy như trước):
//    o.mouth : rest | small | mid | wide | round | teeth — khẩu hình; o.talk tự chạy khẩu hình ở MỌI biểu cảm
//    o.voice : tự nói khi FLAT.speaker === o.voice (hoặc FLAT.speaker = { voice, mouth })
//    o.level : 2 = biểu cảm mạnh (thumbnail, cao trào)
//    o.expr  : thêm suspicious | disgust | smug | cry
//    o.build : child | stout | tall | slim | broad ; o.eyeSize (0.8–1.5) ; o.eyeGap (px, mặc định 60) ; o.blush
//    o.hair  : thêm pigtails | sidePart | messy | spikyUp | undercut | curly | bob | wavy | braid | twinBuns ; o.hat : nonla | khanxep | cap | beanie | straw | safety | shako | crown | wizard | chef | police | pirate | knight | grad | tophat | santa | catears | bunnyears | horns | headphones | dome (+ hatC) ; o.cape : màu áo choàng ; o.scarf : màu
//    o.outfit: thêm tee | blouse | hoodie | suit | sweater | overalls | puffer | student | dress | aodai | fur | armor | robe | uniform | space ; o.pose : thêm magnifier | tweezers | money | knife
//    o.fine  : true = nét tinh: mắt có tròng + đốm sáng, mũi, lông mày, vệt sáng tóc, mảng tối phẳng, nếp áo
//    o.eyes  : dot | big | lash | narrow (+ eyeC) ; o.nose : none | dot | round | long ; o.brows : none | thin | thick
//    o.face  : round | oval | pointed | square | chubby
//    o.pattern: stripes | plaid | dots | flowers (+ patternC)
//    o.alive : thở nhẹ + liếc mắt khi đứng yên
//    FLAT.act(mốc, t) : đổi biểu cảm / động tác có chuyển tiếp ; FLAT.check(o) : danh sách lỗi khai báo
// =========================================================
(function (root) {
  const D = 200, R = 100, LW = 9, INK = '#17120f';
  const BODY_H = 220, HEAD_Y = -(BODY_H + 88);          // tâm đầu so với chân
  const FX = 16, EY = 16;   // mặt lệch phải (góc 3/4)
  const eyesX = (o) => { const g = (o.eyeGap ?? 60) / 2; return [FX - g, FX + g]; };
  let _id = 0; const uid = (p) => p + (++_id);
  const n = (v) => +v.toFixed(1);
  const shape = (d, fill, lw = LW, extra = '') => `<path d="${d}" fill="${fill}" stroke="${INK}" stroke-width="${lw}" stroke-linejoin="round" stroke-linecap="round"${extra}/>`;
  const line = (d, lw = LW, c = INK, extra = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${lw}" stroke-linecap="round" stroke-linejoin="round"${extra}/>`;
  const ell = (cx, cy, rx, ry, fill, lw = 0, extra = '') => `<ellipse cx="${n(cx)}" cy="${n(cy)}" rx="${rx}" ry="${ry}" fill="${fill}"${lw ? ` stroke="${INK}" stroke-width="${lw}"` : ''}${extra}/>`;
  const grp = (s, tr, extra = '') => `<g transform="${tr}"${extra}>${s}</g>`;
  const pol = (deg, r = R + 5, cy = -2) => { const a = deg * Math.PI / 180; return `${n(Math.cos(a) * r)} ${n(Math.sin(a) * r + cy)}`; };
  function shade(hex, f) {
    const v = parseInt(hex.slice(1), 16); let r = v >> 16, g = v >> 8 & 255, b = v & 255;
    const m = (c) => Math.round(f < 0 ? c * (1 + f) : c + (255 - c) * f);
    return '#' + [m(r), m(g), m(b)].map(c => c.toString(16).padStart(2, '0')).join('');
  }
  const rnd = (seed) => { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; };

  // ---------------------------------------------------------------- tóc()
  // mỗi kiểu trả về { far: sau thân, back: sau đầu, front: trước mặt, ear: có vẽ tai không }
  const cap = (a0, a1, hairline) => `M${pol(a0)} A105 105 0 ${(((a1 - a0) % 360) + 360) % 360 > 180 ? 1 : 0} 1 ${pol(a1)} ${hairline}Z`;
  const PART = 'L90 -30 Q60 -70 14 -84 Q-46 -66 -76 -6';   // đường ngôi rẽ giữa (nữ)
  const HAIR = {
    none: () => ({ ear: true }),
    topknot: (c) => ({   // như bản cũ: mái rẽ ngôi lởm chởm, hai chỏm tóc xoè ngang tai, búi + dây hồng trên đỉnh
      earOver: true,
      front: shape('M-102 50 L-108 28 L-126 36 Q-111 18 -109 -5 C-113 -72 -64 -116 0 -116 C64 -116 113 -72 109 -5 Q111 18 126 36 L108 28 L102 50 L86 -4 L72 -38 L56 -20 L40 -44 L26 -24 L4 -64 L-18 -24 L-32 -44 L-48 -20 L-64 -38 L-78 -4Z', c)   // khối tóc đối xứng hai bên
        + line('M-9 -84 Q-31 -72 -44 -49 M9 -84 Q31 -72 44 -49 M-37 -104 Q-75 -84 -85 -32 M37 -104 Q75 -84 85 -32', 3.5, shade(c, .2))
        ,
      top: shape('M-21 -126 L-17 -154 L-8 -138 L0 -164 L8 -138 L17 -154 L21 -126Z', c, 7) + ell(0, -118, 29, 22, c, LW)
        + shape('M-24 -105 Q0 -95 24 -105 L22 -90 Q0 -80 -22 -90Z', '#f29bb0', 6),
    }),
    short: (c) => ({ ear: true, front: shape(cap(192, -24, 'L78 -40 Q52 -66 14 -46 Q-6 -36 -22 -54 Q-58 -58 -80 -24'), c) }),
    crew: (c) => ({ ear: true, front: shape(cap(196, -32, 'Q10 -92 -70 -56 L-84 -32'), c) }),
    bowl: (c) => ({ ear: false, front: shape(cap(170, -12,'L92 -24 Q0 -46 -84 -20 L-90 16'), c) }),
    bun: (c) => ({
      ear: false,
      back: ell(-56, -100, 30, 27, c, LW) + line('M-92 -126 L-28 -80', 11) + line('M-92 -126 L-28 -80', 5, '#d9b24a'),
      front: shape(cap(162, -20, PART + ' L-80 30'), c),
    }),
    ponytail: (c) => ({
      ear: false,
      back: shape('M-74 10 Q-146 44 -122 150 Q-96 112 -64 56Z', c),
      front: shape(cap(162, -20, PART + ' L-80 30'), c),
    }),
    long: (c) => ({
      ear: false,
      far: shape('M-108 -6 C-110 -150 110 -150 108 -6 L114 196 Q112 222 84 214 L-84 214 Q-112 222 -114 196Z', c),
      front: shape(cap(150, -20, PART.replace('-76 -6', '-70 0') + ' L-72 46'), c),
    }),
    ghostLong: (c) => ({
      ear: false,
      far: shape('M-108 -6 C-110 -150 110 -150 108 -6 L116 236 L96 214 L78 250 L58 216 L-58 216 L-78 250 L-96 214 L-116 236Z', c),
      front: shape(cap(150, -6, 'L84 -4 L66 -40 L48 -2 L28 -42 L6 4 L-16 -42 L-38 -2 L-58 -38 L-72 46'), c),
    }),
    // ---- v4.1: thêm kiểu tóc
    sidePart: (c) => ({ ear: true, front: shape(cap(188, -14, 'L92 -8 Q84 -44 40 -62 Q-6 -50 -44 -62 Q-70 -48 -80 -12'), c) + line('M-44 -62 Q-40 -88 -22 -102', 5) }),
    messy: (c) => ({ ear: true, front: shape('M-104 6 L-116 -10 L-107 -34 L-122 -52 L-98 -66 L-100 -92 L-70 -94 L-58 -120 L-32 -108 L-8 -130 L14 -110 L44 -122 L54 -98 L84 -96 L84 -70 L110 -58 L102 -34 L112 -14 L98 -6 L84 -34 L66 -22 L54 -52 L34 -26 L16 -56 L-4 -28 L-22 -54 L-42 -24 L-60 -44 L-80 -8 L-86 14Z', c) }),
spikyUp: (c, o) => ({ ear: true, front: o && o.hat ? shape(cap(192, -18, 'L84 -34 Q40 -58 10 -48 Q-50 -56 -82 -20'), c) : shape('M-104 -14 Q-112 -48 -98 -72 L-112 -104 L-80 -100 L-76 -140 L-44 -118 L-22 -158 L0 -122 L34 -152 L46 -112 L82 -124 L82 -88 L112 -84 L98 -56 Q106 -36 100 -22 L84 -36 Q64 -56 44 -44 L30 -56 L12 -42 L-8 -58 L-26 -42 L-48 -54 Q-70 -44 -80 -16 L-90 2Z', c) }),
    undercut: (c) => ({ ear: true, front: shape('M-101 -22 Q-100 -52 -84 -66 L-64 -50 L-78 -10 L-92 6Z', shade(c, .28), 7) + shape('M-92 -52 C-104 -112 -40 -138 14 -130 C70 -126 108 -92 104 -34 Q92 -58 60 -62 Q10 -46 -40 -58 Q-66 -62 -92 -52Z', c) }),
    curly: (c) => ({
      ear: false,
      far: `<g fill="${c}" stroke="${INK}" stroke-width="${LW}">` + [[-104, 22, 28], [-116, -20, 30], [-100, -64, 32], [-66, -100, 34], [-18, -118, 36], [34, -114, 35], [78, -84, 33], [106, -42, 30], [112, 2, 26]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join('') + '</g>',
      front: shape('M-98 26 Q-112 -10 -96 -50 Q-70 -104 0 -104 Q74 -102 98 -46 Q106 -22 98 -2 Q84 -8 82 -28 Q66 -22 58 -42 Q40 -28 26 -48 Q8 -32 -8 -52 Q-26 -34 -42 -48 Q-54 -26 -72 -30 Q-68 2 -84 6 Q-82 22 -98 26Z', c),
    }),
    bob: (c) => ({
      ear: false,
      far: shape('M-108 -6 C-110 -150 110 -150 108 -6 Q124 60 112 92 Q60 112 0 108 Q-60 112 -116 92 Q-124 60 -108 -6Z', c),
      front: shape(cap(150, -14, 'L90 -18 Q40 -40 0 -36 Q-50 -36 -72 -16 L-76 50'), c),
    }),
    wavy: (c) => ({
      ear: false,
      far: shape('M-108 -6 C-110 -150 110 -150 108 -6 Q132 30 114 68 Q138 108 114 144 Q132 180 104 206 Q84 192 62 208 L-62 208 Q-86 192 -106 206 Q-134 180 -116 144 Q-140 108 -116 68 Q-134 30 -108 -6Z', c),
      front: shape(cap(150, -20, PART.replace('-76 -6', '-66 -14') + ' Q-88 14 -70 50'), c),
    }),
    braid: (c) => ({
      ear: false,
      back: [[-98, 58, 22], [-106, 92, 21], [-108, 126, 19], [-106, 157, 16]].map(([x, y, r]) => ell(x, y, r + 3, r, c, LW)).join('') + shape('M-114 172 L-98 172 L-92 202 L-120 202Z', c, 7) + line('M-116 172 H-96', 9) + line('M-115 172 H-97', 5, '#e2574c'),
      front: shape(cap(162, -20, PART + ' L-80 30'), c),
    }),
    twinBuns: (c) => ({
      ear: true,
      front: shape(cap(184, -10, 'L92 -6 L76 -38 L56 -26 L36 -46 L14 -28 L-8 -46 L-30 -28 L-52 -42 L-72 -16 L-88 -8'), c),
      top: ell(-66, -112, 32, 30, c, LW) + ell(66, -112, 32, 30, c, LW) + line('M-80 -118 q14 -14 28 -2 M52 -118 q14 -14 28 -2', 4, shade(c, .25)),
    }),
    pigtails: (c) => ({
      ear: false,
      back: shape('M-84 -20 Q-150 -34 -146 40 Q-142 84 -118 104 Q-124 50 -82 30Z M84 -30 Q146 -44 144 30 Q140 78 118 100 Q124 46 88 22Z', c),
      front: shape(cap(162, -20, PART + ' L-80 30'), c) + ell(-94, 2, 10, 13, '#f29bb0', 6) + ell(97, -8, 9, 13, '#f29bb0', 6),
    }),
    bald: (c) => ({ ear: true, front: shape('M-99 -34 Q-116 2 -98 40 Q-82 22 -82 -4 Q-84 -24 -99 -34Z', c, 7) }),
  };
  const HAIR_ALIAS = { spiky: 'short' };

  // ---------------------------------------------------------------- khuôn_mặt()
  const EXPRS = ['normal', 'happy', 'angry', 'sad', 'surprised', 'scared', 'tired', 'closed', 'squeeze', 'hollow', 'suspicious', 'disgust', 'smug', 'cry'];
  const EXPR_ALIAS = { calm: 'normal', smile: 'happy', stern: 'angry', binhthuong: 'normal', vui: 'happy', gian: 'angry', buon: 'sad', ngacnhien: 'surprised', so: 'scared' };
  function face(o, pal, t) {
    if (o.mat) return [o.mat + (o.mustache ? shape(`M${FX - 34} 36 Q${FX - 15} 18 ${FX} 29 Q${FX + 15} 18 ${FX + 34} 36 Q${FX} 40 ${FX - 34} 36Z`, o.mustacheC || pal.hair, 6) : ''), o.matOv || ''];   // mặt vẽ riêng (thumbnail)
    const M = o.marks || [], seed = o.seed || 7, look = o.look || 0, [XL, XR] = eyesX(o);
    const strong = o.level === 2, es = (o.eyeSize || 1) * (strong ? 1.22 : 1), up = (es - 1) * 17 + (['big', 'lash'].includes(o.eyes) || (o.fine && !o.eyes) ? 7 : 0);   // up: lông mày nhường chỗ cho mắt to
    const W = (x, q) => es === 1 ? q : grp(q, `translate(${n(x * (1 - es))} ${n(EY * (1 - es))}) scale(${n(es * 100) / 100})`);
    let e = EXPR_ALIAS[o.expr] || o.expr || 'normal';
    if (!EXPRS.includes(e)) e = 'normal';
    const blink = o.blink ?? (((t * 1000 + seed * 1337) | 0) % 4200) < 130;
    if (blink && ['normal', 'tired', 'angry', 'sad'].includes(e)) e = e === 'normal' || e === 'tired' ? 'closed' : e + 'Blink';
    const white = M.includes('browsWhite'), bc = white ? '#f4f1ea' : INK;
    const brow = (d, lw = 7) => { const q = (white ? line(d, lw + 6) : '') + line(d, lw, bc); return up ? grp(q, `translate(0 ${n(-up)})`) : q; };
    const droop = o.eyes === 'lash' && ['tired', 'sad', 'suspicious', 'smug', 'angry', 'disgust'].includes(e);   // mi trên bị mí sụp cắt thành đốm đen nên bỏ mi
    const kind = droop ? 'big' : o.eyes || (o.fine ? 'big' : 'dot'), iris = o.eyeC || '#6b4226', out = (x) => x < FX ? -1 : 1;
    const ring = (x, r1, r2) => o.fine || o.eyeC ? ell(x + look, EY + 1, r1, r2, INK) + ell(x + look, EY + 3, r1 - 2.6, r2 - 3, iris) + ell(x + look, EY, r1 * .5, r2 * .55, INK) + ell(x + look + 3, EY - 6, 3.4, 4, '#fff') + ell(x + look - 3, EY + 7, 1.7, 1.9, '#fff') : ell(x + look, EY + 1, r1, r2, INK) + ell(x + look + 3, EY - 5, 3, 3.6, '#fff');
    const oval = (x) => W(x, kind === 'dot' ? ell(x, EY, 12, 16, '#fff') + ell(x + look, EY + 1, 7.5, 11, INK)
      : kind === 'narrow' ? ell(x, EY + 2, 15, 9, '#fff') + ell(x + look, EY + 2, 6.5, 8, INK) + ell(x + look + 2, EY - 1, 2, 2, '#fff') + line(`M${x - 15} ${EY - 1} Q${x} ${EY - 12} ${x + 15} ${EY - 1}`, 5.5)
      : ell(x, EY, 16, 19, '#fff') + ring(x, 10.5, 14) + line(`M${x - 16} ${EY - 8} Q${x} ${EY - 27} ${x + 16} ${EY - 8}`, 5.5)
        + (kind === 'lash' ? line(out(x) < 0 ? `M${x - 16} ${EY - 8} l-9 -5 M${x - 12} ${EY - 15} l-7 -8` : `M${x + 16} ${EY - 8} l9 -5 M${x + 12} ${EY - 15} l7 -8`, 4.5) : ''));
    const round = (x, pr) => W(x, ell(x, EY, kind === 'dot' ? 15 : 18, kind === 'dot' ? 15 : 19, '#fff', 5) + ell(x + look, EY, pr, pr, INK) + (o.fine ? ell(x + look + pr * .4, EY - pr * .4, pr * .32, pr * .32, '#fff') : ''));
    const shut = (x) => W(x, line(`M${x - 13} ${EY + 2} Q${x} ${EY + 10} ${x + 13} ${EY + 2}`, 7));
    const lidW = kind === 'dot' ? 15 : 19;
    const lid = (x, k, tilt = 0) => { if (kind === 'narrow') k = k * .6 + .3; const ly = EY - 17 + 34 * k - (lidW > 15 ? 2 : 0); return W(x, `<path d="M${x - lidW} ${EY - (lidW > 15 ? 30 : 20)} H${x + lidW} V${ly - tilt} Q${x} ${ly - 3} ${x - lidW} ${ly + tilt}Z" fill="${pal.skin}"/>` + line(`M${x - lidW + 1} ${ly + tilt} Q${x} ${ly - 3} ${x + lidW - 1} ${ly - tilt}`, 5.5)); };
    const browAngry = brow(`M${XL - 17} ${EY - 36} L${XL + 12} ${EY - 22}`, 8) + brow(`M${XR + 17} ${EY - 36} L${XR - 12} ${EY - 22}`, 8);
    const browSad = brow(`M${XL - 15} ${EY - 22} L${XL + 12} ${EY - 33}`, 6.5) + brow(`M${XR + 15} ${EY - 22} L${XR - 12} ${EY - 33}`, 6.5);
    const browUp = [XL, XR].map(x => brow(`M${x - 12} ${EY - 31} Q${x} ${EY - 40} ${x + 12} ${EY - 31}`, 5.5)).join('');
    const MOUTH = '#8a2f2a';
    let s = '', ov = '', mo = '', mouth = false;   // ov = ký hiệu cảm xúc, vẽ đè lên tóc
    // dấu trên da (dưới mắt)
    if (M.includes('freckles')) [[XL - 22, 27], [XL - 12, 34], [XL - 31, 35], [XR + 12, 27], [XR + 22, 33], [XR + 5, 35]].forEach(([x, y]) => s += ell(x, EY + y, 2.7, 2.7, '#c58a5c'));
    if (M.includes('stubble')) { const r = rnd(seed + 3); for (let i = 0; i < 22; i++) { const a = Math.PI * (.14 + .72 * r()), rr = 62 + r() * 22; s += ell(FX * .6 + Math.cos(a) * rr, 14 + Math.sin(a) * rr * .86, 2, 2, INK, 0, ' opacity=".55"'); } }
    if (M.includes('wrinkles')) s += line(`M${FX - 26} -52 q26 -7 52 0 M${FX - 18} -40 q18 -5 36 0 M${XL - 24} ${EY - 4} l-9 -4 M${XL - 24} ${EY + 6} l-9 4 M${XR + 24} ${EY - 4} l9 -4 M${XR + 24} ${EY + 6} l9 4`, 3.5, INK, ' opacity=".55"');
    if (M.includes('scar')) s += line(`M${XL - 26} ${EY - 26} l14 30 M${XL - 28} ${EY - 14} l10 -4 M${XL - 23} ${EY - 2} l10 -4`, 4, '#a8473a');
    switch (e) {
      case 'happy':
        [XL, XR].forEach(x => s += W(x, line(`M${x - 13} ${EY + 5} Q${x} ${EY - 13} ${x + 13} ${EY + 5}`, 7)));
        s += ell(XL - 16, EY + 26, 12, 6.5, '#f08d86', 0, ' opacity=".6"') + ell(XR + 16, EY + 26, 12, 6.5, '#f08d86', 0, ' opacity=".6"');
        mo += shape(`M${FX - 17} 44 Q${FX} 40 ${FX + 17} 44 Q${FX + 15} 70 ${FX} 70 Q${FX - 15} 70 ${FX - 17} 44Z`, MOUTH, 6) + ell(FX, 63, 8, 4.5, '#f08d86');
        mouth = true; break;
      case 'angry': case 'angryBlink':
        s += e === 'angry' ? oval(XL) + oval(XR) + lid(XL, .22, 4) + lid(XR, .22, -4) : shut(XL) + shut(XR);
        s += browAngry; mo += strong ? shape(`M${FX - 20} 72 Q${FX - 18} 46 ${FX} 46 Q${FX + 18} 46 ${FX + 20} 72 Q${FX} 64 ${FX - 20} 72Z`, MOUTH, 6) + line(`M${FX - 10} 53 h20`, 5, '#fff') : line(`M${FX - 12} 58 Q${FX} 47 ${FX + 12} 58`, 6.5);
        ov += grp(line('M-11 -4 Q-4 -4 -4 -11 M4 -11 Q4 -4 11 -4 M11 4 Q4 4 4 11 M-4 11 Q-4 4 -11 4', 5.5, '#ff5244'), 'translate(70 -66)');
        mouth = true; break;
      case 'sad': case 'sadBlink':
        s += e === 'sad' ? oval(XL) + oval(XR) + lid(XL, .34, 7) + lid(XR, .34, -7) : shut(XL) + shut(XR);
        s += browSad; mo += line(`M${FX - 10} 60 Q${FX} 52 ${FX + 10} 60`, 6);
        s += shape(`M${XL - 6} ${EY + 22} q9 14 0 22 q-9 -8 0 -22Z`, '#86cdf2', 4);
        mouth = true; break;
      case 'surprised':
        s += round(XL, 5) + round(XR, 5) + browUp; mo += strong ? ell(FX, 63, 14, 21, MOUTH, 6) + ell(FX, 75, 8, 6, '#f08d86') : ell(FX, 58, 7, 9, MOUTH, 5);
        mouth = true; break;
      case 'scared':
        s += round(XL, 3.6) + round(XR, 3.6) + browSad; mo += strong ? shape(`M${FX - 22} 52 q7 -8 14 -2 t14 0 t14 2 q4 22 -8 26 q-6 -5 -12 0 q-6 5 -12 0 q-12 -6 -10 -26Z`, MOUTH, 6) : line(`M${FX - 17} 58 q4.2 -8 8.5 0 t8.5 0 t8.5 0 t8.5 0`, 5.5);
        ov += line('M-72 -8 v24 M-62 -14 v32 M-52 -8 v24', 4.5, '#6f7fe0');   // vạch sợ nằm cạnh tai
        ov += shape('M104 -44 q11 17 0 27 q-11 -10 0 -27Z', '#86cdf2', 4);
        mouth = true; break;
      case 'squeeze':   // nhắm tịt mắt >  <  (sợ, đau)
        s += line(`M${XL - 11} ${EY - 9} L${XL + 9} ${EY} L${XL - 11} ${EY + 9} M${XR + 11} ${EY - 9} L${XR - 9} ${EY} L${XR + 11} ${EY + 9}`, 6.5) + browSad; mo += line(`M${FX - 17} 58 q4.2 -8 8.5 0 t8.5 0 t8.5 0 t8.5 0`, 5.5);
        ov += line('M-72 -8 v24 M-62 -14 v32 M-52 -8 v24', 4.5, '#6f7fe0') + shape('M104 -44 q11 17 0 27 q-11 -10 0 -27Z', '#86cdf2', 4);
        mouth = true; break;
      case 'tired': s += oval(XL) + oval(XR) + lid(XL, .5) + lid(XR, .5); break;
      case 'closed': s += shut(XL) + shut(XR); break;
      case 'hollow':
        s += ell(XL, EY, 15, 19, '#0b1412') + ell(XR, EY, 15, 19, '#0b1412') + ell(XL, EY + 2, 3.4, 3.4, '#e8fbff') + ell(XR, EY + 2, 3.4, 3.4, '#e8fbff');
        mo += line(`M${FX - 7} 58 q7 -5 14 0`, 4.5, '#0b1412'); mouth = true; break;
      case 'suspicious':   // nghi ngờ: một mắt nheo, một mày nhướn, miệng lệch
        s += oval(XL) + oval(XR) + lid(XL, .5) + lid(XR, .24) + brow(`M${XL - 15} ${EY - 20} L${XL + 13} ${EY - 18}`, 7) + brow(`M${XR - 13} ${EY - 32} Q${XR + 2} ${EY - 44} ${XR + 16} ${EY - 33}`, 7);
        mo += line(`M${FX - 11} 60 Q${FX + 2} 60 ${FX + 13} 53`, 6); mouth = true; break;
      case 'smug':         // đắc ý: mắt lim dim, cười nhếch
        s += oval(XL) + oval(XR) + lid(XL, .46, 2) + lid(XR, .46, -2) + brow(`M${XL - 14} ${EY - 27} Q${XL} ${EY - 34} ${XL + 13} ${EY - 25}`, 6.5) + brow(`M${XR - 13} ${EY - 29} Q${XR + 2} ${EY - 42} ${XR + 15} ${EY - 31}`, 6.5);
        mo += line(`M${FX - 13} 55 Q${FX + 4} 68 ${FX + 20} 47 M${FX + 15} 44 q6 1 8 6`, 6); mouth = true; break;
      case 'disgust':      // ghê sợ: nheo mắt, lè lưỡi, má tái xanh
        s += ell(FX, 58, 54, 25, '#9cbf6a', 0, ' opacity=".38"') + W(XL, line(`M${XL - 13} ${EY - 7} L${XL + 10} ${EY + 1} L${XL - 11} ${EY + 7}`, 6.5)) + oval(XR) + lid(XR, .45, -4) + browAngry;
        mo += line(`M${FX - 19} 54 q6 -8 12 0 t12 0 t12 0`, 5.5) + shape(`M${FX - 1} 55 h15 v13 q-7 11 -15 0Z`, '#f08d86', 5); mouth = true; break;
      case 'cry':          // khóc to: nhắm mắt, hai dòng nước mắt, miệng mếu mở
        s += shape(`M${XL - 9} ${EY + 7} h17 Q${XL + 5} 58 ${XL + 1} 84 Q${XL - 10} 82 ${XL - 21} 70 Q${XL - 10} 46 ${XL - 9} ${EY + 7}Z M${XR - 8} ${EY + 7} h17 Q${XR + 12} 46 ${XR + 21} 62 Q${XR + 10} 76 ${XR - 2} 80 Q${XR - 4} 56 ${XR - 8} ${EY + 7}Z`, '#86cdf2', 4) + shut(XL) + shut(XR) + browSad;
        mo += shape(`M${FX - 15} 68 Q${FX - 16} 46 ${FX} 46 Q${FX + 16} 46 ${FX + 15} 68 Q${FX} 60 ${FX - 15} 68Z`, MOUTH, 6); mouth = true; break;
      default: s += oval(XL) + oval(XR);
        if ((o.brows || (o.fine ? 'thin' : 'none')) !== 'none' && !white) s += brow(`M${XL - 13} ${EY - 26} Q${XL} ${EY - 34} ${XL + 12} ${EY - 27}`, o.brows === 'thick' ? 9 : 5.5) + brow(`M${XR - 12} ${EY - 27} Q${XR} ${EY - 34} ${XR + 13} ${EY - 26}`, o.brows === 'thick' ? 9 : 5.5);
    }
    if (white && !['angry', 'angryBlink', 'sad', 'sadBlink', 'surprised', 'scared'].includes(e)) s += brow(`M${XL - 15} ${EY - 27} L${XL + 12} ${EY - 25}`, 8) + brow(`M${XR + 15} ${EY - 27} L${XR - 12} ${EY - 25}`, 8);
    if ((o.blush ?? o.fine) && !['happy', 'disgust', 'cry'].includes(e)) s += ell(XL - 16, EY + 26, 12, 6.5, '#f08d86', 0, ' opacity=".6"') + ell(XR + 16, EY + 26, 12, 6.5, '#f08d86', 0, ' opacity=".6"');
    // miệng: mặc định không vẽ; khi nói thì khẩu hình thay miệng của biểu cảm, chỉ giữ độ cong khoé
    const nose = o.nose || (o.fine ? 'dot' : 'none'), nc = shade(pal.skin, -.36);
    if (nose === 'dot') s += line(`M${FX + 2} 34 q6 3 1 7`, 4.5, nc);
    if (nose === 'round') s += shape(`M${FX - 7} 38 Q${FX - 8} 25 ${FX + 4} 25 Q${FX + 17} 26 ${FX + 14} 38 Q${FX + 4} 45 ${FX - 7} 38Z`, shade(pal.skin, -.08), 4.5);
    if (nose === 'long') s += line(`M${FX + 2} 16 Q${FX + 16} 34 ${FX + 13} 38 Q${FX + 6} 43 ${FX - 2} 39`, 5, INK);
    const viseme = speaking(o, t);
    if (viseme) mo = mouthShape(viseme, { happy: 6, smug: 5, sad: -5, angry: -5, scared: -4, squeeze: -4, cry: -6, disgust: -4 }[e.replace('Blink', '')] || 0, MOUTH);
    if (strong && mo) mo = grp(mo, `translate(${FX} 56) scale(1.25) translate(${-FX} -56)`);
    const gr = 23 * Math.max(1, es);
    if (M.includes('glasses')) s += [XL, XR].map(x => ell(x, EY + 1, n(23 * Math.max(1, es)), n(23 * Math.max(1, es)), '#cfe4ff', 5.5, ` fill-opacity="${o.fine ? .07 : .18}"`)).join('') + line(`M${n(XL + gr)} ${EY - 2} q${n((XR - XL) / 2 - gr)} -7 ${n(XR - XL - 2 * gr)} 0 M${n(XL - gr)} ${EY - 2} L-96 ${EY - 10}`, 5.5);
    if (M.includes('squareGlasses')) s += [XL, XR].map(x => `<rect x="${n(x - gr - 1)}" y="${n(EY - gr * .78)}" width="${n(gr * 2 - 2)}" height="${n(gr * 1.62)}" rx="7" fill="#cfe4ff" fill-opacity=".18" stroke="${INK}" stroke-width="6.5"/>`).join('') + line(`M${n(XL + gr - 2)} ${EY - 4} H${n(XR - gr)} M${n(XL - gr)} ${EY - 4} L-96 ${EY - 10}`, 5.5);
    if (M.includes('sunglasses')) s += [XL, XR].map(x => shape(`M${n(x - 25)} ${EY - 16} H${n(x + 25)} Q${n(x + 24)} ${EY + 21} ${n(x)} ${EY + 21} Q${n(x - 24)} ${EY + 21} ${n(x - 25)} ${EY - 16}Z`, '#26262e', 5.5) + line(`M${n(x - 14)} ${EY - 7} l8 13`, 4, '#7c8494')).join('') + line(`M${n(XL + 22)} ${EY - 13} H${n(XR - 22)} M${n(XL - 24)} ${EY - 13} L-96 ${EY - 12}`, 6.5);
    if (M.includes('mole')) s += ell(FX + 28, 52, 3.6, 3.6, INK);
    if (M.includes('bandaid')) s += grp(shape('M-21 -9 h42 a4 4 0 0 1 4 4 v10 a4 4 0 0 1 -4 4 h-42 a4 4 0 0 1 -4 -4 v-10 a4 4 0 0 1 4 -4z', '#f1dcae', 5) + ell(-5, 0, 2, 2, INK) + ell(5, 0, 2, 2, INK), `translate(${XR + 15} ${EY + 37}) rotate(-24)`);
    if (o.beard) {
      const bd = o.beard === 'goatee' ? `M${FX - 15} 64 Q${FX} 58 ${FX + 15} 64 Q${FX + 10} 104 ${FX + 2} 128 Q${FX - 10} 104 ${FX - 15} 64Z`
        : `M${FX - 40} 56 Q${FX} 46 ${FX + 40} 56 Q${FX + 32} 124 ${FX + 4} 172 Q${FX - 32} 124 ${FX - 40} 56Z`;
      s += shape(bd, o.beardC || '#efece4', 7);
    }
    s += mo;   // miệng nằm trên râu, dưới ria
    if (o.mustache) s += shape(`M${FX - 27} 52 Q${FX - 13} 40 ${FX} 48 Q${FX + 13} 40 ${FX + 27} 52 Q${FX} 56 ${FX - 27} 52Z`, o.mustacheC || pal.hair, 5);
    return [s, ov];
  }

  // ---------------------------------------------------------------- khẩu hình
  const MOUTHS = ['rest', 'small', 'mid', 'wide', 'round', 'teeth'];
  // c = độ cong khoé miệng: dương = cười, âm = mếu
  function mouthShape(k, c, fill) {
    const open = (w, h, tongue) => { const y = 56 - c * .5; return shape(`M${FX - w} ${n(y)} Q${FX} ${n(y - 5 + c * .6)} ${FX + w} ${n(y)} Q${FX + w * .9} ${n(y + h + c * .4)} ${FX} ${n(y + h + c * .4)} Q${n(FX - w * .9)} ${n(y + h + c * .4)} ${FX - w} ${n(y)}Z`, fill, 5.5) + (tongue ? ell(FX, y + h - 4, w * .5, 4, '#f08d86') : ''); };
    switch (k) {
      case 'small': return open(8, 8);
      case 'mid': return open(11, 14);
      case 'wide': return open(14, 23, true);
      case 'round': return ell(FX, 60, 7.5, 9.5, fill, 5.5);
      case 'teeth': return open(14, 11) + line(`M${FX - 8} ${n(58 - c * .2)} h16`, 4.5, '#fff');
      default: return line(`M${FX - 10} ${n(58 - c * .5)} Q${FX} ${n(58 + c)} ${FX + 10} ${n(58 - c * .5)}`, 5.5);
    }
  }
  const BABBLE = ['mid', 'wide', 'small', 'teeth', 'mid', 'round', 'small', 'rest', 'wide', 'mid', 'teeth', 'small', 'round', 'mid', 'rest', 'small'];
  // trả về khẩu hình đang dùng, hoặc null nếu không nói
  function speaking(o, t) {
    if (o.mouth) return MOUTHS.includes(o.mouth) ? o.mouth : 'rest';
    const sp = root.FLAT.speaker, who = sp && (sp.voice || sp);
    const byVoice = o.talk == null && o.voice && who === o.voice;
    if (!o.talk && !byVoice) return null;
    if (byVoice && sp.mouth) return sp.mouth;
    return BABBLE[(Math.floor(t * 12 + 1e-6) * 5 + (o.seed || 0)) % BABBLE.length];   // mỗi khẩu hình giữ 2 khung
  }

  // ---------------------------------------------------------------- mũ()
  function hat(o) {
    const c = o.hatC;
    switch (o.hat) {
      case 'nonla': return shape('M-138 -40 Q-60 -108 0 -166 Q60 -108 138 -40 Q0 -12 -138 -40Z', c || '#ead9a6') + line('M-92 -74 Q0 -48 92 -74 M-52 -112 Q0 -94 52 -112', 3.5, shade(c || '#ead9a6', -.25));
      case 'shako': return shape('M-84 -52 L-74 -196 Q0 -216 74 -196 L84 -52 Q0 -86 -84 -52Z', c || '#26262e') + shape('M-100 -44 Q0 -92 100 -44 Q0 -62 -100 -44Z', '#15151b') + shape('M0 -160 L20 -132 L0 -104 L-20 -132Z', '#ffd23f');
      case 'khanxep': return shape('M-104 -30 C-112 -100 -58 -128 0 -128 C58 -128 112 -100 104 -30 Q0 -72 -104 -30Z', c || '#26262e') + line('M-98 -56 Q0 -98 98 -56 M-84 -82 Q0 -118 84 -82', 4, shade(c || '#26262e', .3));
      case 'beanie': return shape('M-106 -26 C-108 -104 -54 -134 0 -134 C54 -134 106 -104 104 -32 Q0 -60 -106 -26Z', c || '#4a7fb5') + shape('M-110 -20 Q0 -56 107 -26 L108 -56 Q0 -88 -110 -50Z', shade(c || '#4a7fb5', -.2)) + ell(0, -140, 17, 16, shade(c || '#4a7fb5', .35), 7);
      case 'straw': return shape('M-74 -58 Q-72 -140 0 -140 Q72 -140 74 -58Z', c || '#e6c878') + shape('M-76 -56 Q0 -36 76 -56 L75 -80 Q0 -60 -75 -80Z', '#b0573a', 6) + shape('M-150 -44 Q0 -84 150 -44 Q132 -18 0 -30 Q-132 -18 -150 -44Z', c || '#e6c878');
      case 'safety': return shape('M-106 -34 C-106 -106 -54 -136 0 -136 C54 -136 106 -106 106 -34Z', c || '#f2c230') + shape('M-16 -138 H16 V-36 H-16Z', shade(c || '#f2c230', .25), 6) + shape('M-122 -40 Q0 -56 134 -36 Q132 -20 118 -20 Q0 -38 -120 -22Z', shade(c || '#f2c230', -.12));
      case 'cap': return shape('M-104 -28 C-106 -98 -56 -124 0 -124 C56 -124 100 -98 102 -34 Q0 -58 -104 -28Z', c || '#d8503f') + shape('M40 -48 Q108 -58 158 -26 Q150 -10 102 -20 Q70 -34 38 -30Z', shade(c || '#d8503f', -.2)) + ell(0, -124, 9, 6, shade(c || '#d8503f', -.2), 5);
      case 'crown': { const k = c || '#f2c230'; return shape('M-84 -62 L-98 -148 L-52 -108 L0 -166 L52 -108 L98 -148 L84 -62 Q0 -84 -84 -62Z', k) + shape('M-87 -46 Q0 -72 87 -46 L85 -72 Q0 -96 -85 -72Z', shade(k, -.16), 7) + [-98, 0, 98].map((x, i) => ell(x, i === 1 ? -170 : -152, 9, 9, shade(k, .35), 5.5)).join('') + shape('M0 -90 l11 13 l-11 13 l-11 -13z', '#d8402f', 5) + ell(-48, -74, 6, 6, '#4aa3e0', 4.5) + ell(48, -74, 6, 6, '#4aa3e0', 4.5); }
      case 'wizard': { const k = c || '#4a3f8a'; return shape('M-78 -58 C-52 -120 -34 -180 6 -226 Q40 -238 66 -206 Q36 -212 34 -190 C48 -140 64 -100 80 -58Z', k) + shape('M-80 -56 Q0 -34 82 -56 L74 -84 Q0 -64 -69 -84Z', shade(k, -.35), 6) + shape('M-152 -40 Q0 -86 154 -40 Q132 -14 0 -30 Q-132 -14 -152 -40Z', k) + shape('M-14 -76 h30 v26 h-30z', '#f2c230', 5.5); }
      case 'chef': { const k = c || '#ffffff'; return shape('M-76 -66 C-132 -84 -122 -160 -66 -154 C-56 -204 52 -206 64 -156 C120 -162 132 -86 78 -66Z', k) + line('M-34 -92 Q-40 -116 -34 -134 M4 -96 V-146 M42 -92 Q48 -116 42 -134', 4.5, shade(k, -.22)) + shape('M-86 -40 Q0 -66 88 -40 L82 -84 Q0 -106 -80 -84Z', k); }
      case 'police': { const k = c || '#2b3a63'; return shape('M-96 -52 L-118 -112 Q-60 -146 0 -146 Q62 -146 120 -112 L98 -52 Q0 -78 -96 -52Z', k) + shape('M-98 -36 Q0 -64 100 -36 L102 -62 Q0 -90 -100 -62Z', shade(k, -.3), 7) + shape('M-52 -40 Q30 -62 112 -34 Q104 -10 60 -16 Q0 -28 -48 -20Z', '#1c1c24', 7) + shape('M16 -134 l8 13 l15 2 l-11 11 l3 16 l-15 -8 l-15 8 l3 -16 l-11 -11 l15 -2z', '#f2c230', 5); }
      case 'pirate': { const k = c || '#26262e'; return shape('M-146 -44 Q-128 -112 -58 -118 Q0 -178 58 -118 Q130 -112 148 -44 Q0 -84 -146 -44Z', k) + line('M-126 -62 Q0 -98 128 -62', 5, '#f2c230') + ell(4, -122, 17, 15, '#f7f3e6', 5) + shape('M-6 -110 h20 v12 h-20z', '#f7f3e6', 5) + ell(-2, -122, 3.5, 4, INK) + ell(11, -122, 3.5, 4, INK); }
      case 'knight': { const k = c || '#aab4c0'; return shape('M-8 -128 Q-70 -196 -128 -150 Q-86 -152 -74 -112Z', '#d8402f', 7) + shape('M-110 40 C-122 -90 -60 -132 0 -132 C62 -132 118 -90 112 40 L88 48 Q92 -30 60 -44 Q16 -54 -28 -44 Q-58 -30 -52 44Z', k) + line('M4 -128 V-52', 7, shade(k, -.28)) + [-82, 98].map(x => ell(x, 8, 5, 5, shade(k, .4), 4)).join('') + line('M-84 -58 Q-74 -88 -48 -102', 7, shade(k, .45)); }
      case 'grad': { const k = c || '#2a2f45'; return shape('M-86 -40 Q0 -66 88 -40 L84 -96 H-82Z', k) + shape('M-146 -104 L2 -152 L150 -104 L2 -58Z', shade(k, .1)) + line('M2 -104 L112 -92 V-44', 6, '#f2c230') + shape('M104 -48 h16 l5 32 h-26z', '#f2c230', 5); }
      case 'tophat': { const k = c || '#26262e'; return shape('M-72 -62 L-80 -196 Q0 -212 80 -196 L72 -62Z', k) + shape('M-73 -56 Q0 -38 73 -56 L75 -88 Q0 -70 -75 -88Z', '#b5392f', 6) + shape('M-124 -52 Q0 -84 126 -52 Q112 -28 0 -38 Q-112 -28 -124 -52Z', k); }
      case 'santa': { const k = c || '#d8402f'; return shape('M-98 -48 C-92 -130 -20 -176 60 -148 Q118 -128 134 -66 Q100 -98 78 -90 L96 -48Z', k) + ell(134, -56, 20, 20, '#ffffff', 7) + shape('M-104 -28 Q-124 -48 -104 -66 Q0 -98 102 -66 Q122 -46 102 -28 Q0 -58 -104 -28Z', '#ffffff'); }
      case 'catears': { const k = c || pick(o); return shape('M-92 -48 L-88 -158 L-22 -100Z', k) + shape('M92 -48 L88 -158 L22 -100Z', k) + shape('M-78 -80 L-76 -130 L-44 -102Z', '#f4a9b4', 5) + shape('M78 -80 L76 -130 L44 -102Z', '#f4a9b4', 5); }
      case 'bunnyears': { const k = c || '#f7f3ee'; return shape('M-66 -82 C-104 -150 -92 -232 -58 -232 C-22 -232 -14 -150 -22 -96Z', k) + shape('M66 -82 C104 -150 92 -232 58 -232 C22 -232 14 -150 22 -96Z', k) + shape('M-55 -104 C-74 -160 -70 -206 -57 -206 C-40 -206 -36 -150 -38 -108Z', '#f4a9b4', 5) + shape('M55 -104 C74 -160 70 -206 57 -206 C40 -206 36 -150 38 -108Z', '#f4a9b4', 5); }
      case 'horns': { const k = c || '#e8dcc0'; return shape('M-84 -54 C-128 -84 -126 -138 -98 -166 C-98 -128 -82 -110 -46 -92Z', k) + shape('M84 -54 C128 -84 126 -138 98 -166 C98 -128 82 -110 46 -92Z', k) + line('M-108 -104 l20 -4 M-100 -84 l22 -8 M108 -104 l-20 -4 M100 -84 l-22 -8', 5, shade(k, -.3)); }
      case 'headphones': { const k = c || '#e8503f'; return line('M-104 8 C-116 -154 116 -154 104 8', 22) + line('M-104 8 C-116 -154 116 -154 104 8', 9, k) + shape('M-124 -20 h22 q12 0 12 12 v40 q0 12 -12 12 h-22 q-10 0 -10 -12 v-40 q0 -12 10 -12z', k, 7.5) + shape('M100 -20 h14 q10 0 10 12 v40 q0 12 -10 12 h-14 q-8 0 -8 -12 v-40 q0 -12 8 -12z', k, 7.5); }
      case 'dome': return `<circle cx="0" cy="-2" r="136" fill="${c || '#cfe8ff'}" fill-opacity=".22" stroke="${INK}" stroke-width="${LW}"/>` + line('M-108 -34 Q-96 -84 -54 -108 M-38 -116 l10 -4', 9, '#ffffff') + ell(-134, 4, 13, 24, '#c9d0d8', 7) + ell(134, 4, 13, 24, '#c9d0d8', 7);
      default: return '';
    }
  }
  const OPEN = ['crown', 'catears', 'bunnyears', 'horns', 'headphones', 'dome'];   // không che tóc
  const pick = (o) => o.hairC || '#2a1c16';   // tai thú mặc định theo màu tóc

  // khuôn mặt: nửa trên luôn là nửa vòng tròn (để mọi kiểu tóc vừa khít), chỉ đổi hàm và má
  const JAW = {
    oval: 'C99 50 46 107 0 107 C-46 107 -99 50 -100 0', pointed: 'C98 42 34 112 4 112 C-34 112 -98 42 -100 0',
    square: 'C102 66 88 99 46 100 H-46 C-88 99 -102 66 -100 0', chubby: 'C113 46 92 101 0 101 C-92 101 -113 46 -100 0',
  };
  const facePath = (o) => JAW[o.face] ? `M-100 0 A100 100 0 0 1 100 0 ${JAW[o.face]}Z` : `M-100 0 A100 100 0 1 1 100 0 A100 100 0 1 1 -100 0Z`;

  // ---------------------------------------------------------------- đầu()
  function head(o, pal, t, hs) {
    let h = hs.back || '';
    const ear = ell(-97, 12, 14, 16, pal.skin, LW) + ((o.marks || []).includes('earring') ? ell(-104, 32, 6, 6, '#e0b83a', 4) : '');
    if (hs.ear) h += ear;
    if (o.fine) {
      const id = uid('fh'), d = facePath(o);
      h += `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${pal.skin}"/><g clip-path="url(#${id})"><path d="M-110 -20 Q-96 78 14 96 Q60 98 84 66 L90 130 H-120Z" fill="${shade(pal.skin, -.1)}"/>${hs.shadow || ''}</g>` + line(d);
    } else h += JAW[o.face] ? shape(facePath(o), pal.skin) : `<circle r="${R}" fill="${pal.skin}" stroke="${INK}" stroke-width="${LW}"/>`;
    const [f, ov] = face(o, pal, t);
    h += f + (hs.front || '') + (hs.top || '') + (hs.earOver ? ear : '')
      + (!hs.ear && !hs.earOver && (o.marks || []).includes('earring') ? ell(-84, 47, 6.5, 6.5, '#e0b83a', 4) : '');   // tóc che tai thì khuyên thò ra dưới tóc
    if (o.headband) h += shape('M-100 -30 Q0 -60 99 -34 L100 -16 Q0 -42 -101 -10Z', o.headband, 7);
    return h + hat(o) + ov;
  }

  // ---------------------------------------------------------------- thân()
  // dáng lật đật: vai hẹp bo tròn, phình dần xuống. Đáy hơi gợn: lệch nhẹ ~3 px giữa hai múi (như nét vẽ tay) — không thẳng tắp, không bo tròn, không lồi lõm mạnh
  const BODY = 'M-44 -222 C-58 -222 -63 -210 -65 -192 C-69 -130 -78 -84 -78 -44 C-78 -18 -70 -1 -50 3 C-36 5 -22 5 -10 2 C-2 0 6 0 14 1 C28 3 40 4 52 3 C68 1 78 -18 78 -44 C78 -84 69 -130 65 -192 C63 -210 58 -222 44 -222Z';
  // dáng người: [bề ngang, bề cao] của thân so với chuẩn; đầu giữ nguyên cỡ
  const BUILD = { normal: [1, 1], child: [.88, .66], stout: [1.32, .96], tall: [.94, 1.3], slim: [.82, 1.06], broad: [1.12, 1.08] };
  const ALINE = 'M-42 -222 C-56 -222 -60 -210 -61 -192 C-62 -150 -76 -100 -94 -30 C-98 -12 -90 0 -70 3 C-48 6 -24 5 -10 2 C-2 0 6 0 14 1 C32 4 56 5 74 3 C92 0 98 -12 94 -30 C76 -100 62 -150 61 -192 C60 -210 56 -222 42 -222Z';   // váy xoè
  const VEE = 'M-56 -222 C-76 -222 -86 -208 -84 -188 C-82 -140 -74 -90 -72 -44 C-72 -18 -66 -1 -48 3 C-36 5 -22 5 -10 2 C-2 0 6 0 14 1 C28 3 40 4 50 3 C64 1 72 -18 72 -44 C74 -90 82 -140 84 -188 C86 -208 76 -222 56 -222Z';      // vai rộng
  const cutOf = (o) => o.outfit === 'dress' || o.outfit === 'robe' ? ALINE : o.build === 'broad' ? VEE : BODY;
  const buildOf = (o) => BUILD[o.build] || BUILD.normal;
  const scalePath = (d, kx, ky) => { let i = 0; return d.replace(/-?\d+(\.\d+)?/g, (v) => n(v * (i++ % 2 ? ky : kx))); };
  const band = (y, h, sag = 5) => `M-95 ${y} Q0 ${y + sag} 95 ${y} V${y + h} Q0 ${y + h + sag} -95 ${y + h}Z`;
  function body(o, pal) {
    const cid = uid('fb'), det = o.details || [], bx = 8, ao = o.outfit === 'ao', tee = o.outfit === 'tee', blouse = o.outfit === 'blouse', [kx, ky] = buildOf(o), B = kx === 1 && ky === 1 ? cutOf(o) : scalePath(cutOf(o), kx, ky), fit = o.outfit, dk = shade(pal.shirt, -.2), lt = shade(pal.shirt, .3);
    const trim = o.trim || shade(pal.shirt, -.24), sash = o.sash || (ao ? shade(pal.shirt, -.42) : null);
    let s = o.cape ? shape(scalePath('M-52 -216 C-104 -160 -126 -70 -136 -4 Q-106 -14 -88 0 Q-60 -12 -34 2 L40 2 Q66 -12 90 0 Q110 -14 138 -4 C126 -70 104 -160 56 -216Z', kx, ky), o.cape) + line(scalePath('M-98 -120 Q-108 -60 -110 -18 M100 -120 Q110 -60 112 -18', kx, ky), 5, shade(o.cape, -.3)) : '';   // áo choàng nằm sau thân
    s += `<clipPath id="${cid}"><path d="${B}"/></clipPath><path d="${B}" fill="${pal.shirt}"/><g clip-path="url(#${cid})">` + (kx === 1 && ky === 1 ? '<g>' : `<g transform="scale(${kx} ${ky})">`);
    // quần (dải tối thay chân) + viền gấu áo
    if (!o.ghost && fit !== 'dress' && fit !== 'robe') s += `<rect x="-95" y="-38" width="190" height="60" fill="${pal.pants}"/>` + line('M-95 -38 H95', 6.5) + line('M-95 -49 H95', 5, shade(pal.shirt, .3));   // dải chân: mép trên thẳng
    if (o.pattern) {   // hoạ tiết vải, nằm dưới mọi chi tiết may
      const pc = o.patternC || lt, bot = o.ghost ? 6 : -49; let q = '';
      if (o.pattern === 'stripes') for (let y = -212; y < bot; y += 28) q += `<path d="${band(y, 11)}" fill="${pc}"/>`;
      if (o.pattern === 'plaid') { for (let y = -206; y < bot; y += 34) q += `<path d="${band(y, 12)}" fill="${pc}" opacity=".6"/>`; for (let x = -84; x < 95; x += 34) q += `<rect x="${x}" y="-230" width="12" height="${bot + 230}" fill="${pc}" opacity=".6"/>`; }
      if (o.pattern === 'dots' || o.pattern === 'flowers') for (let y = -204, r = 0; y < bot - 4; y += 25, r++) for (let x = -84 + (r % 2) * 16; x < 95; x += 32) q += o.pattern === 'dots' ? ell(x, y, 5, 5, pc) : [0, 72, 144, 216, 288].map(a => ell(x + Math.cos(a / 57.3) * 5.5, y + Math.sin(a / 57.3) * 5.5, 4, 4, pc)).join('') + ell(x, y, 3, 3, '#f7d774');
      s += `<svg x="-130" y="-240" width="260" height="${bot + 240}" viewBox="-130 -240 260 ${bot + 240}">${q}</svg>`;
    }
    if (det.includes('thocam')) { const tc = o.thocam || ['#b3241b', '#e0b84a', '#f0e8d8']; s += `<path d="${band(-104, 18)}" fill="${tc[0]}"/><path d="${band(-86, 5)}" fill="${tc[1]}"/>`; for (let q = -60; q < 70; q += 20) s += `<path d="M${q} ${n(-98 + 2.5 * (1 - (q / 95) ** 2))} l7 6 l-7 6 l-7 -6z" fill="${tc[2]}"/>`; }
    if (ao) {   // áo cài chéo: vạt trái đè vạt phải, viền cổ khác màu
      const r = `M${bx + 42} -228 L${bx + 12} -176`, l = `M-34 -228 L${bx + 28} -146`;
      s += shape(`M-24 -228 L${bx + 40} -228 L${bx + 12} -176Z`, pal.inner, 6) + line(r, 20) + line(r, 11, trim) + line(l, 20) + line(l, 11, trim) + line(`M${bx + 28} -146 V-40`, 6);
      [-126, -66].forEach(y => s += line(`M${bx + 19} ${y} h18`, 6, '#eadcb4'));
    } else if (tee) {   // áo thun: cổ tròn, một sọc ngực
      s += shape(`M-30 -230 Q${bx} -182 ${bx + 38} -230Z`, pal.skin, 6) + line(`M-33 -228 Q${bx} -170 ${bx + 41} -228`, 6, trim) + (det.includes('plain') ? '' : `<path d="${band(-128, 20)}" fill="${trim}"/>`);
    } else if (fit === 'hoodie') {   // áo nỉ có mũ: mũ vòng cổ, dây rút, túi bụng
      s += shape(`M-62 -232 Q-56 -178 ${bx} -166 Q${bx + 62} -178 ${bx + 62} -232 L${bx + 34} -232 Q${bx + 24} -196 ${bx} -192 Q-26 -196 -32 -232Z`, dk, 6.5) + shape(`M-30 -232 Q${bx - 22} -196 ${bx} -192 Q${bx + 24} -196 ${bx + 36} -232Z`, pal.inner, 5.5)
        + line(`M${bx - 12} -172 v32 M${bx + 14} -172 v26`, 5, '#f4ecd9') + shape(`M${bx - 34} -106 H${bx + 34} L${bx + 48} -62 H${bx - 48}Z`, dk, 6);
    } else if (fit === 'suit') {     // vest: sơ mi trắng, cà vạt, khăn túi
      s += shape(`M-34 -230 L${bx} -104 L${bx + 42} -230Z`, '#f7f5ee', 6) + shape(`M${bx - 9} -212 h18 l-4 14 l9 60 l-14 20 l-14 -20 l9 -60z`, o.trim || '#b5392f', 5)
        + shape(`M-52 -230 L-34 -230 L${bx} -104 L${bx - 12} -88 L-46 -168 L-32 -178Z`, dk, 6) + shape(`M${bx + 60} -230 L${bx + 42} -230 L${bx} -104 L${bx + 12} -88 L${bx + 54} -168 L${bx + 40} -178Z`, dk, 6)
        + line(`M${bx} -98 V-40`, 6) + ell(bx + 13, -84, 4.5, 4.5, INK) + ell(bx + 13, -62, 4.5, 4.5, INK);
    } else if (fit === 'sweater') {  // áo len: cổ lọ, dải hoa văn, bo gấu
      s += shape(`M-36 -232 V-206 Q${bx} -192 ${bx + 44} -206 V-232Z`, dk, 6) + line(`M-20 -222 v14 M-2 -222 v18 M18 -222 v18 M36 -222 v14`, 3.5, shade(pal.shirt, -.4))
        + (o.pattern ? '' : `<path d="${band(-146, 34)}" fill="${o.trim || '#f4ecd9'}"/>` + line('M-90 -122 l15 -14 l15 14 l15 -14 l15 14 l15 -14 l15 14 l15 -14 l15 14 l15 -14 l15 14 l15 -14 l15 14', 5.5, pal.shirt))
        + `<path d="${band(-64, 16, 2)}" fill="${dk}"/>` + line('M-72 -62 v12 M-56 -62 v12 M-40 -62 v12 M-24 -62 v12 M-8 -62 v12 M8 -62 v12 M24 -62 v12 M40 -62 v12 M56 -62 v12 M72 -62 v12', 3.5, shade(pal.shirt, -.4));
    } else if (fit === 'overalls') { // quần yếm: màu yếm lấy theo pants
      const p = pal.pants;
      s += shape(`M-28 -230 Q${bx} -192 ${bx + 36} -230Z`, pal.skin, 6) + shape(`M-44 -142 H${bx + 52} L${bx + 58} -100 H98 V10 H-98 V-100 H-50Z`, p, 6.5) + line(`M-36 -138 L-46 -230 M${bx + 44} -138 L${bx + 52} -230`, 22) + line(`M-36 -138 L-46 -230 M${bx + 44} -138 L${bx + 52} -230`, 11, p)
        + ell(-35, -134, 7, 7, '#e8c14a', 4.5) + ell(bx + 43, -134, 7, 7, '#e8c14a', 4.5) + line(`M${bx - 18} -116 h40 v28 q-20 12 -40 0z`, 5, shade(p, .32));
    } else if (fit === 'puffer') {   // áo phao: từng múi ngang, khoá kéo, cổ cao
      s += [-176, -138, -100, -64].map(y => line(`M-95 ${y} Q-40 ${y + 13} ${bx} ${y + 3} Q${bx + 44} ${y + 13} 95 ${y}`, 6)).join('') + [-196, -158, -120, -84].map(y => line(`M${bx + 22} ${y} q14 5 26 2`, 5, lt)).join('')
        + line(`M${bx} -212 V-49`, 12) + line(`M${bx} -212 V-49`, 4, '#d8dde2') + shape(`M-52 -232 V-204 Q${bx} -184 ${bx + 58} -204 V-232Z`, dk, 6.5);
    } else if (fit === 'student') {  // đồng phục: cổ bẻ, khăn quàng / nơ
      const c = o.trim || '#d63c33';
      s += line(`M${bx} -180 V-42`, 5.5) + [-128, -98, -68].map(y => ell(bx + 12, y, 4, 4, '#fff', 3.5)).join('') + shape(`M-44 -232 L${bx} -186 L-28 -166 L-56 -206Z`, '#ffffff', 6) + shape(`M${bx + 52} -232 L${bx} -186 L${bx + 36} -166 L${bx + 62} -206Z`, '#ffffff', 6)
        + shape(`M${bx - 2} -184 L${bx - 26} -122 L${bx - 4} -132Z M${bx + 2} -184 L${bx + 28} -126 L${bx + 6} -134Z`, c, 5) + ell(bx, -182, 9, 9, c, 5);
    } else if (fit === 'dress') {    // váy xoè: cổ tròn, eo thắt, xếp ly
      s += `<path d="M-130 -40 H130 V20 H-130Z" fill="${pal.shirt}"/>` + shape(`M-28 -232 Q${bx} -186 ${bx + 36} -232Z`, pal.skin, 6) + `<path d="M-36 -226 Q${bx} -170 ${bx + 44} -226" fill="none" stroke="${o.trim || '#fff6e6'}" stroke-width="7"/>`
        + line('M-44 -112 Q-54 -60 -62 -14 M-14 -108 Q-18 -56 -20 -14 M22 -108 Q28 -56 30 -14 M50 -112 Q62 -60 70 -14', 5, dk) + shape(band(-136, 18), o.sash || dk, 6) + `<path d="M-130 -20 Q0 -10 130 -20 V-9 Q0 1 -130 -9Z" fill="${o.trim || '#fff6e6'}"/>`;
    } else if (fit === 'aodai') {    // áo dài: cổ đứng, cài chéo, tà xẻ lộ quần
      s += shape(`M-26 -234 V-204 Q${bx} -194 ${bx + 32} -204 V-234Z`, pal.shirt, 6) + line(`M${bx + 2} -200 Q${bx + 32} -182 ${bx + 56} -170`, 5.5) + ell(bx + 14, -193, 4, 4, '#e8c14a', 3) + ell(bx + 36, -180, 4, 4, '#e8c14a', 3)
        + `<path d="M-100 -52 H100 V-16 Q0 -8 -100 -16Z" fill="${pal.shirt}"/>` + line('M-100 -14 Q0 -6 58 -13', 6) + `<path d="M46 -96 L110 -110 V-12 H60Z" fill="${pal.pants}"/>` + line('M46 -98 L60 -12', 6)
        + (o.pattern ? '' : [[-26, -92, 1], [2, -66, .8], [-34, -52, .7]].map(([x, y, k]) => grp([0, 72, 144, 216, 288].map(a => ell(Math.cos(a / 57.3) * 9, Math.sin(a / 57.3) * 9, 6.5, 6.5, o.trim || '#fff6e6')).join('') + ell(0, 0, 5, 5, '#e8c14a'), `translate(${x} ${y}) scale(${k})`)).join(''));
    } else if (fit === 'fur') {   // áo da thú vắt một vai, gấu răng cưa
      const dk2 = shade(pal.shirt, -.3), sp = o.patternC || dk2;
      s += `<rect x="-95" y="-58" width="190" height="80" fill="${pal.skin}"/>` + shape('M-100 -240 H100 V-58 L84 -34 L66 -56 L48 -30 L30 -54 L10 -30 L-8 -54 L-28 -30 L-46 -56 L-64 -32 L-82 -56 L-100 -40Z', pal.shirt, 6.5)
        + shape('M100 -240 V-150 L78 -170 L66 -152 L48 -180 L34 -166 L18 -196 L4 -186 L-12 -212 L-24 -206 L-34 -240Z', pal.skin, 6)
        + (det.includes('plain') ? '' : ell(-48, -150, 11, 8, sp) + ell(-16, -116, 13, 9, sp) + ell(34, -128, 10, 7, sp) + ell(-52, -88, 10, 7, sp) + ell(12, -80, 9, 7, sp) + ell(52, -92, 11, 8, sp))
        + line('M-62 -118 l-5 9 M-30 -178 l-5 9 M24 -100 l-5 9 M58 -118 l-5 9 M-20 -70 l-5 9', 4, dk2);
      if (det.includes('bone')) s += line('M-40 -216 Q8 -150 56 -216', 4.5) + [[-26,-196,20],[-8,-184,10],[10,-180,0],[28,-184,-10],[44,-196,-20]].map(([x,y,r]) => grp(shape('M-5 0 H5 L1 20Z', '#fbf3dd', 4), `translate(${x} ${y}) rotate(${r})`)).join('');
      if (det.includes('sash2')) s += shape(band(-92, 14), dk2, 5.5);
    } else if (fit === 'armor') {   // giáp: tấm ngực, vai, đai, vảy giáp dưới
      s += shape('M-100 -112 H100 V-40 H-100Z', dk, 6) + [-92, -66].map((y, r) => line([-72, -48, -24, 0, 24, 48, 72].map(x => `M${x - 12 + r * 12} ${y} q12 18 24 0`).join(' '), 5)).join('')
        + shape(`M-58 -232 Q-70 -150 -52 -118 Q${bx} -88 ${bx + 60} -118 Q${bx + 74} -150 ${bx + 62} -232Z`, pal.shirt, 7) + line(`M${bx} -186 V-104`, 5.5, dk) + line('M-44 -192 Q-48 -160 -40 -138', 7, shade(pal.shirt, .5))
        + shape(`M-34 -234 Q${bx} -178 ${bx + 40} -234Z`, pal.inner, 6) + shape('M-100 -214 Q-60 -222 -46 -184 Q-60 -160 -100 -160Z', lt, 6.5) + shape('M100 -214 Q70 -222 60 -184 Q72 -160 100 -160Z', lt, 6.5)
        + shape(band(-118, 16), o.trim || '#7a4a26', 6) + shape(`M${bx - 13} -122 h26 v24 h-26z`, '#f2c230', 5.5);
    } else if (fit === 'robe') {    // áo thụng dài: vạt chéo, đai rộng, gấu viền
      const tr = o.trim || '#f2c230';
      s += shape(`M-26 -230 L${bx + 40} -230 L${bx + 8} -164Z`, pal.inner, 6) + line(`M${bx + 44} -230 L${bx + 6} -160 M-36 -230 L${bx + 34} -128`, 23) + line(`M${bx + 44} -230 L${bx + 6} -160 M-36 -230 L${bx + 34} -128`, 12, tr)
        + line(`M${bx + 24} -106 Q${bx + 34} -60 ${bx + 36} -10 M-34 -100 Q-46 -56 -52 -16`, 5, dk) + `<path d="M-130 -26 Q0 -14 130 -26 V8 H-130Z" fill="${tr}"/>` + line('M-130 -26 Q0 -14 130 -26', 5.5) + (sash ? '' : shape(band(-134, 26), dk, 6) + shape(`M${bx - 10} -136 h22 v32 h-22z`, tr, 5));
    } else if (fit === 'uniform') { // sắc phục: cổ bẻ, cà vạt, cầu vai, phù hiệu, thắt lưng
      const tr = o.trim || '#26304a';
      s += line(`M${bx} -180 V-60`, 5.5) + shape(`M${bx - 8} -204 h16 l-4 14 l8 48 l-12 16 l-12 -16 l8 -48z`, tr, 5) + shape(`M-42 -232 L${bx} -196 L-22 -170 L-54 -206Z`, lt, 6) + shape(`M${bx + 50} -232 L${bx} -196 L${bx + 30} -170 L${bx + 60} -206Z`, lt, 6)
        + line('M-52 -152 h30 v26 h-30z', 5) + line(`M-52 -144 h30`, 5) + shape(`M${bx + 34} -156 l6 10 l12 2 l-9 9 l2 12 l-11 -6 l-11 6 l2 -12 l-9 -9 l12 -2z`, '#f2c230', 4.5)
        + shape('M-80 -212 l28 -8 l4 14 l-34 10z', tr, 5) + shape('M84 -212 l-24 -8 l-4 14 l30 10z', tr, 5) + shape(band(-70, 18), '#26262e', 6) + shape(`M${bx - 13} -71 h26 v20 h-26z`, '#f2c230', 5);
    } else if (fit === 'space') {   // đồ du hành: vòng cổ, bảng nút, ống thở
      s += shape(`M-66 -236 V-206 Q${bx} -180 ${bx + 66} -206 V-236Z`, '#c9d0d8', 7) + shape(`M${bx - 36} -160 h72 q8 0 8 8 v44 q0 8 -8 8 h-72 q-8 0 -8 -8 v-44 q0 -8 8 -8z`, '#dfe6ee', 6)
        + ell(bx - 22, -142, 7, 7, '#d8402f', 4.5) + ell(bx, -142, 7, 7, '#f2c230', 4.5) + ell(bx + 22, -142, 7, 7, '#4fae5a', 4.5) + line(`M${bx - 26} -118 h52`, 7, '#4a5a78') + line('M-76 -196 Q-66 -150 -40 -132', 17) + line('M-76 -196 Q-66 -150 -40 -132', 7, '#9aa6b4')
        + `<path d="${band(-84, 14)}" fill="${o.trim || '#e8743a'}"/>` + line('M-95 -84 Q0 -79 95 -84 M-95 -70 Q0 -65 95 -70', 5);
    } else if (blouse) {   // áo blouse phòng thí nghiệm: ve rộng, hai túi, lộ áo trong
      s += shape(`M-30 -228 L${bx} -118 L${bx + 38} -228Z`, o.trim || '#6fa8c9', 6) + shape(`M-50 -228 L-30 -228 L${bx} -118 L${bx - 14} -104 L-40 -176Z`, pal.shirt, 6) + shape(`M${bx + 58} -228 L${bx + 38} -228 L${bx} -118 L${bx + 14} -104 L${bx + 46} -176Z`, pal.shirt, 6)
        + line(`M${bx} -112 V-40 M-54 -84 h30 v24 h-30z M${bx + 28} -84 h30 v24 h-30z`, 5) + ell(bx + 12, -92, 4, 4, INK) + ell(bx + 12, -66, 4, 4, INK);
    } else {    // áo khoác mở cổ: ve áo sẫm màu, lộ áo trong
      s += shape(`M-30 -228 L${bx} -142 L${bx + 38} -228Z`, pal.inner, 6)
        + shape(`M-46 -228 L-30 -228 L${bx} -142 L${bx - 8} -124Z`, trim, 6) + shape(`M${bx + 54} -228 L${bx + 38} -228 L${bx} -142 L${bx + 8} -124Z`, trim, 6)
        + line(`M${bx} -126 V-40`, 6);
      if (det.includes('buttons') || !det.length || sash) (sash ? [-112, -64] : [-112, -88, -64]).forEach(y => s += ell(bx + 13, y, 4.5, 4.5, pal.inner, 3.5));
    }
    if (det.includes('patch')) s += shape('M-60 -152 l22 -3 l3 22 l-22 3z', shade(pal.shirt, -.2), 4.5) + line('M-54 -147 l4 4 M-46 -140 l4 4', 3);
    if (det.includes('pocket')) s += line(`M${bx + 24} -150 h22 v22 h-22z`, 5);
    if (sash) s += shape(band(-105, 18), sash, 6)   // đai lưng thắt nút, hai đuôi buông
      + shape(`M${bx - 4} -84 Q${bx - 12} -66 ${bx - 17} -50 L${bx - 4} -54 Q${bx} -68 ${bx + 3} -84Z`, sash, 5) + shape(`M${bx + 1} -84 Q${bx + 12} -70 ${bx + 21} -58 L${bx + 9} -50 Q${bx + 4} -66 ${bx - 1} -84Z`, sash, 5)
      + ell(bx + 1, -88, 9, 10, sash, 5);
    if (det.includes('apron')) s += shape('M-48 -158 H58 V-46 H-48Z', '#9a8a66', 6) + line('M-48 -158 L-32 -228 M58 -158 L42 -228', 6);
    if (det.includes('strap')) s += line('M-50 -214 L52 -44', 22) + line('M-50 -214 L52 -44', 11, '#6a5232');
    if (o.fine) s += `<path d="M-130 -240 H-46 Q-34 -130 -54 14 H-130Z" fill="${INK}" opacity=".13"/><path d="M-70 -226 Q8 -186 84 -226 V-206 Q8 -166 -70 -206Z" fill="${INK}" opacity=".16"/>` + (['puffer', 'sweater', 'dress', 'blouse', 'hoodie', 'aodai', 'overalls', 'armor', 'robe', 'uniform', 'space'].includes(fit) ? '' : line('M-58 -74 q12 10 24 9 M62 -80 q-11 10 -22 10' + (det.includes('pocket') ? '' : ' M58 -166 q-8 12 -6 24'), 4, shade(pal.shirt, -.34)));   // mảng tối phẳng + nếp vải
    s += '</g></g>' + line(B);
    if (det.includes('collar')) s += grp(shape('M-86 -206 q-8 -20 14 -22 q6 -18 26 -10 q14 -12 30 0 q16 -10 30 0 q16 -10 30 2 q22 -4 22 14 q18 8 4 24 q2 18 -20 14 q-8 16 -28 6 q-14 14 -32 2 q-16 14 -32 0 q-18 10 -28 -6 q-22 2 -16 -24z', o.furC || '#f1e4cc', 6.5), `translate(0 ${n(220 * (1 - ky))})`);
    if (o.cape) s += grp(shape(`M-66 -214 Q0 -186 74 -214 L68 -192 Q0 -164 -62 -192Z`, o.cape, 6.5) + ell(bx, -186, 11, 11, '#f2c230', 5.5), `translate(0 ${n(220 * (1 - ky))})`);
    if (o.scarf) s += grp(shape(`M${bx + 14} -196 L${bx + 40} -200 L${bx + 48} -132 L${bx + 22} -128Z`, shade(o.scarf, -.14), 7) + shape('M-70 -222 Q0 -196 76 -222 Q88 -198 72 -186 Q0 -164 -66 -186 Q-82 -200 -70 -222Z', o.scarf, 7), `translate(0 ${n(220 * (1 - ky))})`);
    return s;
  }

  // ---------------------------------------------------------------- bàn_tay()
  // nét mảnh hơn thân (6 px), hình nắm tay hơi méo có u ngón cái — không tròn vo
  // khối tròn méo nhẹ (không tròn vo, không lồi lõm mạnh) + nét ngón cái ngắn, mảnh
  const HAND = 'M-15 -9 C-11 -14 -4 -15.5 2 -14.5 C8 -13.5 13 -11 15.5 -6 C18 -1 17 6 13.5 10.5 C10 14.5 4 16 -2 15 C-8 14 -13.5 10.5 -16 5 C-18 0 -18 -5 -15 -9Z';
  const CREASE = 'M-7.5 -8 Q-2.5 -3 -3.5 3.5';
  // hand(x, y, pal, _, rot, flip, sc): flip = tay bên trái (lật gương), sc = phóng to cho cận cảnh
  const hand = (x, y, pal, _g, rot = 0, flip = false, sc = 1) => grp(shape(HAND, pal.skin, n(5.5 / sc)) + line(CREASE, n(3.2 / sc)), `translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${flip ? -sc : sc} ${sc})`);
  // bàn tay xoè (che mặt): ba ngón + lòng bàn tay, một khối viền liền; gốc toạ độ ở lòng bàn tay, ngón hướng lên
  function openHand(x, y, pal, rot = 0, flip = false, sc = 1) {
    const f = 'M-13 -4 L-15 -27 M0 -4 V-33 M13 -4 L15 -27', th = 'M14 6 L27 -4', c = pal.skin;
    const q = line(f, 24) + line(th, 22) + ell(0, 6, 21, 17, INK) + line(f, 13.5, c) + line(th, 12, c) + ell(0, 6, 15.6, 11.6, c) + line('M-7 -10 L-7.5 -25 M7 -10 L7.5 -25', 3);
    return grp(q, `translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${flip ? -sc : sc} ${sc})`);
  }
  const fx = (d, op = .8) => line(d, 4.5, INK, ` opacity="${op}"`);   // vạch chuyển động
  const stick = (d, c, w = 11) => line(d, w + 9) + line(d, w, c);
  function flame(x, y, s, t) {
    const f = 1 + .12 * Math.sin(t * 13) + .07 * Math.sin(t * 7.3), sw = Math.sin(t * 9) * 4;
    return grp(shape(`M0 0 C-22 -10 -20 -34 ${sw} ${-62 * f} C20 -34 22 -10 0 0Z`, '#ff8a2a', 6) + `<path d="M0 -4 C-10 -10 -9 -22 ${sw * .6} ${-34 * f} C9 -22 10 -10 0 -4Z" fill="#ffd66b"/>`, `translate(${x} ${y}) scale(${s})`);
  }
  function glow(x, y, r, t, a = .55) {
    const id = uid('fg'), f = 1 + .06 * Math.sin(t * 13) + .04 * Math.sin(t * 7.3);
    return `<radialGradient id="${id}"><stop offset="0" stop-color="#ffd27a" stop-opacity="${a}"/><stop offset=".5" stop-color="#ffb04a" stop-opacity="${a * .35}"/><stop offset="1" stop-color="#ffb04a" stop-opacity="0"/></radialGradient><circle cx="${x}" cy="${y}" r="${n(r * f)}" fill="url(#${id})" style="mix-blend-mode:screen"/>`;
  }
  const aura = (o, t) => o.pose === 'lantern' ? glow(88, -62, 240, t) : o.pose === 'torch' ? glow(118, -238, 250, t) : '';   // quầng sáng nằm SAU nhân vật, nét vẫn phẳng
  function handShapes(o, pal, t) {
    const [XL, XR] = eyesX(o);
    const pf = Object.assign({}, pal, { skin: shade(pal.skin, -.04) });   // tay đè lên mặt: tông da sẫm hơn một chút để tách khỏi mặt
    const hx = 88, hy = -128;
    switch (o.pose || 'idle') {
      case 'lantern': return line(`M${hx - 15} ${hy + 40} Q${hx} ${hy - 12} ${hx + 15} ${hy + 40}`, 5)
        + shape(`M${hx - 19} ${hy + 50} Q${hx - 27} ${hy + 76} ${hx - 17} ${hy + 96} H${hx + 17} Q${hx + 27} ${hy + 76} ${hx + 19} ${hy + 50}Z`, '#ffe08a', 7)
        + flame(hx, hy + 92, .42, t)
        + shape(`M${hx - 15} ${hy + 38} h30 l6 13 h-42z`, '#4d525c', 7) + shape(`M${hx - 21} ${hy + 96} h42 v12 h-42z`, '#4d525c', 7)
        + hand(hx, hy, pal, true);
      case 'torch': return grp(stick(`M${hx + 6} ${hy + 76} L${hx - 4} ${hy - 82}`, '#8a5a34') + shape(`M${hx - 18} ${hy - 100} h28 l-4 26 h-20z`, '#5a4636', 7) + flame(hx - 4, hy - 96, 1, t) + hand(hx, hy, pal, true), 'translate(34 0)');   // đứng ngoài mặt
      case 'staff': return stick(`M${hx + 32} -8 L${hx + 38} -338`, '#9a6a3c') + hand(hx + 34, hy, pal, true);   // gậy đứng ngoài mặt
      case 'point': return line(`M${hx + 8} ${hy - 18} L${hx + 40} ${hy - 31}`, 18) + line(`M${hx + 8} ${hy - 18} L${hx + 40} ${hy - 31}`, 9, pal.skin) + hand(hx + 2, hy - 16, pal, false, -20);
      case 'wave': { const w = Math.sin(t * 9); return line(`M${hx + 54} ${hy - 126} q10 10 6 24 M${hx + 68} ${hy - 134} q14 14 8 36`, 4.5, INK, ` opacity="${n(.35 + .35 * Math.abs(w))}"`) + hand(hx + 28 + w * 7, hy - 112 - Math.abs(w) * 6, pal, false, 60 + w * 14); }
      case 'mouth': return openHand(FX + 20, HEAD_Y + 62, pf, -72, false, 1.05);   // một bàn tay xoè bịt ngang miệng
      case 'chest': return hand(-24, -150, pal, 0, -20, true) + hand(38, -150, pal, 0, 20);
      // ---- động tác mới ----
      case 'think': return hand(FX + 34, HEAD_Y + 96, pf, 0, -35);                                         // chống cằm
      case 'scratch': { const k = Math.floor(t * 12) % 2; return hand(-104 + k * 4, HEAD_Y - 52 + k * 6, pal, 0, 130 + k * 12, true)   // gãi đầu
          + fx(`M-150 ${HEAD_Y - 80} l-10 -8 M-152 ${HEAD_Y - 58} l-14 0 M-146 ${HEAD_Y - 36} l-10 8`, .6); }
      case 'facepalm': return openHand(FX + 14, HEAD_Y + EY + 14, pf, -14, false, 1.62);   // bàn tay xoè úp giữa mặt, ngón lên trán
      case 'coverEyes': return openHand(XL - 6, HEAD_Y + EY + 14, pf, 14, true, 1.12) + openHand(XR + 6, HEAD_Y + EY + 14, pf, -14, false, 1.12);   // hai bàn tay xoè che hai mắt
      case 'clap': { const g = Math.abs(Math.sin(t * 8)), d = 6 + g * 22;                                   // vỗ tay
          return hand(8 - d, -150, pal, 0, 80, true) + hand(18 + d, -150, pal, 0, -80) + (g < .25 ? fx('M-24 -190 l-10 -12 M13 -196 v-16 M50 -190 l10 -12') : ''); }
      case 'pray': return hand(4, -158, pal, 0, 75, true) + hand(24, -158, pal, 0, -75);                     // chắp tay
      case 'shrug': { const b = Math.abs(Math.sin(t * 3)) * 6;                                               // nhún vai, hai tay ngửa
          return hand(-102, -160 - b, pal, 0, -150, true) + hand(112, -160 - b, pal, 0, 150); }
      case 'cheer': { const b = Math.abs(Math.sin(t * 7)) * 14;                                              // giơ nắm tay ăn mừng
          return hand(112, -340 - b, pal, 0, -70) + fx(`M140 ${-382 - b} l12 -12 M152 ${-352 - b} h16 M86 ${-388 - b} l-6 -14`); }
      case 'stop': return hand(118, -210, pal, 0, -95, false, 1.25) + fx('M154 -250 q12 18 0 36 M168 -258 q16 26 0 52', .5);   // đưa tay chặn
      case 'knock': { const k = Math.floor(t * 8) % 2;                                                       // gõ cửa
          return hand(116 + k * 10, -190, pal, 0, -20) + (k ? fx('M142 -214 l12 -8 M146 -190 h14 M142 -166 l12 8') : ''); }
      case 'beckon': { const r = Math.sin(t * 7) * 25; return hand(108, -180, pal, 0, -60 + r); }           // vẫy gọi lại gần
      case 'hips': return hand(-74, -96, pal, 0, -10, true) + hand(84, -96, pal, 0, 10);                     // chống nạnh
      case 'flashlight': { const j = Math.sin(t * 23) * 1.5;   // cầm đèn pin giơ ngang ngực, chùm sáng hắt ra phía trước
          return grp(shape('M-13 -46 h26 v64 h-26z', '#3a3e46', 6) + shape('M-20 -70 h40 l-7 26 h-26z', '#4d525c', 6) + ell(0, -70, 20, 6, '#fff6c8', 5), `translate(${hx + 14} ${hy - 26 + j}) rotate(52)`)
            + hand(hx, hy, pal, 0, 10); }
      case 'hold': return shape('M-26 -154 h70 v48 h-70z', o.holdC || '#c99a5a', 7) + line('M-26 -138 h70', 4, INK, ' opacity=".4"') + hand(-28, -126, pal, 0, -70, true, .9) + hand(46, -126, pal, 0, 70, false, .9);   // ôm vật trước bụng
      case 'magnifier': return line(`M${hx + 14} ${hy - 14} L${hx + 34} ${hy - 44}`, 19) + line(`M${hx + 14} ${hy - 14} L${hx + 34} ${hy - 44}`, 9, '#8a5a34') + ell(hx + 52, hy - 74, 33, 33, '#cfe9f7', 9, ' fill-opacity=".6"') + line(`M${hx + 36} ${hy - 82} q6 -14 20 -16`, 5, '#fff') + hand(hx + 10, hy - 6, pal);   // kính lúp
      case 'tweezers': return line(`M${hx + 6} ${hy - 6} Q${hx + 44} ${hy - 40} ${hx + 84} ${hy - 34} M${hx + 6} ${hy - 6} Q${hx + 50} ${hy - 8} ${hx + 84} ${hy - 30}`, 12) + line(`M${hx + 6} ${hy - 6} Q${hx + 44} ${hy - 40} ${hx + 84} ${hy - 34} M${hx + 6} ${hy - 6} Q${hx + 50} ${hy - 8} ${hx + 84} ${hy - 30}`, 4.5, '#c3ccd4') + hand(hx + 6, hy - 4, pal, 0, -20);   // kẹp gắp; đầu kẹp ở (172, -160)
      case 'money': return grp(shape('M-30 -46 h60 v34 h-60z', '#8fbf7a', 6) + shape('M-26 -38 h60 v34 h-60z', '#a9d394', 6) + ell(4, -21, 9, 9, '#8fbf7a', 4), `translate(${hx + 14} ${hy}) rotate(-12)`) + hand(hx + 8, hy, pal);
      case 'knife': return shape(`M${hx + 16} ${hy - 16} L${hx + 24} ${hy - 78} Q${hx + 48} ${hy - 50} ${hx + 38} ${hy - 14}Z`, '#d5dde3', 6) + line(`M${hx + 26} ${hy - 12} L${hx + 22} ${hy + 14}`, 20) + line(`M${hx + 26} ${hy - 12} L${hx + 22} ${hy + 14}`, 10, '#6a4a32') + hand(hx + 20, hy, pal);
      default: return '';
    }
  }
  const POSES = ['idle', 'lantern', 'torch', 'staff', 'point', 'wave', 'mouth', 'chest', 'think', 'scratch', 'facepalm', 'coverEyes', 'clap', 'pray', 'shrug', 'cheer', 'stop', 'knock', 'beckon', 'hips', 'hold', 'flashlight', 'magnifier', 'tweezers', 'money', 'knife'];
  const ON_HEAD = ['mouth', 'think', 'scratch', 'facepalm', 'coverEyes'];        // tay dính vào đầu: nghiêng theo đầu
  const BY_HEAD = ON_HEAD.concat('wave', 'cheer');                               // cao ngang đầu: lên xuống theo dáng người
  const CENTER = ['chest', 'clap', 'pray', 'hold'], GROUND = ['lantern', 'torch', 'staff'];
  function hands(o, pal, t, tilt) {
    const pose = o.pose || 'idle', [kx, ky] = buildOf(o), k = o.handK ?? 1, dh = 220 * (1 - ky);
    let s = handShapes(o, pal, t);
    if (!s) return '';
    if (ON_HEAD.includes(pose) && tilt) s = grp(s, `rotate(${n(tilt)} 0 ${HEAD_Y + 96})`);
    const side = !BY_HEAD.includes(pose) && !CENTER.includes(pose);
    const dy = BY_HEAD.includes(pose) ? dh : GROUND.includes(pose) ? 0 : 130 * (1 - ky);
    if (pose === 'hips' || pose === 'shrug') { const w = 72 * (kx - 1), y = pose === 'hips' ? -96 : -160 - Math.abs(Math.sin(t * 3)) * 6; if (w) s = pose === 'hips' ? hand(-74 - w, y, pal, 0, -10, true) + hand(84 + w, y, pal, 0, 10) : hand(-102 - w, y, pal, 0, -150, true) + hand(112 + w, y, pal, 0, 150); if (dy) s = grp(s, `translate(0 ${n(dy)})`); }
    else if (dy || (side && kx > 1)) s = grp(s, `translate(${side ? n(Math.max(0, 72 * (kx - 1))) : 0} ${n(dy)})`);
    return k === 1 ? s : grp(s, `translate(0 -130) scale(${k}) translate(0 130)`);   // tay bung ra từ thân khi đổi động tác
  }

  // ---------------------------------------------------------------- chuyển động chuẩn (24 khung/giây)
  const MOTION = {
    walk(t) { const p = ((t * 24) % 20) / 20; return { bob: Math.abs(Math.sin(p * Math.PI * 2)) * 11, lean: 4 }; },           // 20 khung/chu kỳ, thân nhún 2 nhịp, hơi nghiêng người
    nod(t) { const k = [0, 20, 0, 20, 0, 0, 0, 0]; return { tilt: k[Math.floor(t * 24 / 3) % k.length] }; },                  // 20° quanh trục cổ, mỗi nhịp giữ 3 khung
    shiver(t) { const k = [0, -5, 4, -4, 5]; return { dx: k[Math.floor(t * 24 / 2) % k.length] }; },                          // 5 khoá, cách 2 khung, giữ cứng
  };

  // ---------------------------------------------------------------- diễn xuất có chuyển tiếp
  // act([{ at: 0, expr: 'normal' }, { at: 2.1, expr: 'surprised', pose: 'point' }], t)
  // trả về phần khai báo để trộn vào nhân vật. Đổi mốc: 2 khung lấy đà (chớp mắt, thun người) rồi 3 khung bung ra.
  function act(keys, t) {
    const ks = keys.slice().sort((a, b) => a.at - b.at);
    let i = 0; while (i + 1 < ks.length && ks[i + 1].at <= t + 1e-6) i++;
    const strip = ({ at, ...rest }) => rest;
    const cur = strip(ks[i]), f = Math.floor((t - ks[i].at) * 24 + 1e-3);
    if (i === 0 || f < 0 || f >= 5) return Object.assign({ t }, cur);
    const prev = strip(ks[i - 1]), moved = (prev.pose || 'idle') !== (cur.pose || 'idle');
    if (f < 2) return Object.assign({ t }, prev, { squash: f ? .94 : .97, handK: moved ? (f ? .55 : .8) : 1 }, ['surprised', 'scared'].includes(cur.expr) ? null : { blink: true });
    return Object.assign({ t }, cur, { squash: [1.05, 1.025, 1][f - 2], handK: moved ? [.75, 1.1, 1.04][f - 2] : 1 });
  }
  function alive(o, t) {   // đứng yên vẫn sống: thở (giữ 3 khung một nấc) + thỉnh thoảng liếc mắt
    const sd = o.seed || 7, tb = Math.floor(t * 8 + 1e-6) / 8, c = (t + sd * .73) % 4.6;
    return { squash: 1 + .009 * Math.sin(tb * 2.3 + sd), look: c > 3.1 && c < 3.5 ? 4 : c >= 3.5 && c < 3.9 ? -4 : 0 };
  }

  // ---------------------------------------------------------------- soát khai báo
  const OPTS = {
    outfit: ['shirt', 'ao', 'tee', 'blouse', 'hoodie', 'suit', 'sweater', 'overalls', 'puffer', 'student', 'dress', 'aodai', 'fur', 'armor', 'robe', 'uniform', 'space'], hat: ['nonla', 'khanxep', 'cap', 'beanie', 'straw', 'safety', 'shako', 'crown', 'wizard', 'chef', 'police', 'pirate', 'knight', 'grad', 'tophat', 'santa', 'catears', 'bunnyears', 'horns', 'headphones', 'dome'],
    eyes: ['dot', 'big', 'lash', 'narrow'], nose: ['none', 'dot', 'round', 'long'], brows: ['none', 'thin', 'thick'], face: ['round'].concat(Object.keys(JAW)), pattern: ['stripes', 'plaid', 'dots', 'flowers'], build: Object.keys(BUILD), beard: ['goatee', 'long'], mouth: MOUTHS, pose: POSES,
    marks: ['freckles', 'bandaid', 'stubble', 'wrinkles', 'mole', 'scar', 'glasses', 'squareGlasses', 'sunglasses', 'earring', 'browsWhite'], details: ['patch', 'pocket', 'buttons', 'apron', 'strap', 'thocam', 'plain', 'bone', 'collar', 'sash2'],
  };
  const COLORS = ['hairC', 'skin', 'shirt', 'pants', 'sash', 'trim', 'headband', 'scarf', 'cape', 'hatC', 'beardC', 'mustacheC', 'holdC', 'eyeC', 'patternC'];
  const KEYS = COLORS.concat(['furC'], Object.keys(OPTS), ['hair', 'expr', 'mustache', 'look', 'blink', 'talk', 'voice', 'level', 'fine', 'eyeSize', 'eyeGap', 'blush', 'alive', 'walk', 'shiver', 'tilt', 'flip', 'ghost', 'opacity', 'seed', 't', 'thocam', 'squash', 'handK', 'peg', 'mat', 'matOv']);
  const HEX = /^#[0-9a-f]{6}$/i;
  const dist = (a, b) => { const d = Array.from({ length: a.length + 1 }, (_, i) => [i]); for (let j = 1; j <= b.length; j++) d[0][j] = j; for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] !== b[j - 1])); return d[a.length][b.length]; };
  const near = (v, list) => { const [w, k] = list.map(q => [q, dist(String(v).toLowerCase(), q.toLowerCase())]).sort((a, b) => a[1] - b[1])[0]; return k <= 3 ? ` Có phải "${w}"?` : ` Có: ${list.join(', ')}.`; };
  function check(o) {
    const e = [], one = (k, v, list) => { if (v != null && !list.includes(v)) e.push(`${k}: không có "${v}".${near(v, list)}`); };
    Object.keys(o).forEach(k => { if (!KEYS.includes(k)) e.push(`không có khoá "${k}".${near(k, KEYS).slice(0, 60)}`); });
    one('hair', o.hair, Object.keys(HAIR).concat(Object.keys(HAIR_ALIAS)));
    one('expr', o.expr, EXPRS.concat(Object.keys(EXPR_ALIAS)));
    ['outfit', 'hat', 'build', 'beard', 'mouth', 'pose', 'eyes', 'nose', 'brows', 'face', 'pattern'].forEach(k => one(k, o[k], OPTS[k]));
    ['marks', 'details'].forEach(k => (o[k] || []).forEach(v => one(k, v, OPTS[k])));
    COLORS.forEach(k => { if (o[k] != null && !HEX.test(o[k]) && !/^#[0-9a-f]{3}$/i.test(o[k])) e.push(`${k}: "${o[k]}" không phải màu hex dạng #rrggbb.`); });
    return e;
  }
  const warned = new Set();
  // báo mỗi lỗi một lần, đổi #abc thành #aabbcc, bỏ màu hỏng để dùng màu mặc định
  function clean(o) {
    check(o).forEach(m => { if (!warned.has(m)) { warned.add(m); if (typeof console !== 'undefined') console.warn('flatChar · ' + m); } });
    let c = null;
    COLORS.forEach(k => { if (o[k] != null && !HEX.test(o[k])) { c = c || Object.assign({}, o); if (/^#[0-9a-f]{3}$/i.test(o[k])) c[k] = '#' + [...o[k].slice(1)].map(q => q + q).join(''); else delete c[k]; } });
    return c || o;
  }

  function flatChar(x, y, sc, o = {}) {
    o = clean(o);
    if (o.alive) { const a = alive(o, o.t || 0); o = Object.assign({}, o, { squash: o.squash && o.squash !== 1 ? o.squash : a.squash, look: o.look ?? a.look }); }
    const t = o.t || 0, ghost = !!o.ghost;
    const pal = {
      skin: ghost ? '#dcebee' : (o.skin || '#f7d8c0'), shirt: ghost ? '#bcd3d8' : (o.shirt || '#6b5a48'),
      pants: o.pants || '#2e2c30', hair: ghost ? '#2c3f46' : (o.hairC || '#2a1c16'), inner: ghost ? '#e6f2f4' : '#f4ecd9',
    };
    const kind = HAIR[o.hair] ? o.hair : (HAIR_ALIAS[o.hair] || (o.hair ? 'short' : 'none'));
    const hs = HAIR[kind](pal.hair, o);
    if (o.hat && !OPEN.includes(o.hat)) hs.top = '';   // đội mũ thì bỏ búi / chỏm trên đỉnh
    if (o.fine && hs.front) {   // bóng tóc đổ lên trán: chính hình tóc, dịch xuống, tô phẳng
      const sk = shade(pal.skin, -.13);
      hs.shadow = grp(HAIR[kind](sk, o).front.split(INK).join(sk), 'translate(3 10)');
      if (!['topknot', 'bald', 'undercut', 'spikyUp'].includes(kind)) hs.front += line('M-62 -72 Q-44 -92 -18 -97 M-4 -99 L6 -99', 7, shade(pal.hair, .3));
    }
    const m = Object.assign({ bob: 0, lean: 0, dx: 0, tilt: 0 }, o.walk ? MOTION.walk(t) : null, o.shiver ? MOTION.shiver(t) : null);
    const float = ghost ? Math.sin(t * 1.7 + (o.seed || 0)) * 8 : 0;
    const tilt = (o.tilt || 0) + m.tilt, headY = n(HEAD_Y + 220 * (1 - buildOf(o)[1])), q = o.squash || 1;
    const headTr = `translate(0 ${headY}) rotate(${n(tilt)} 0 96)`;
    let s = ghost ? '' : aura(o, t);
    if (hs.far) s += grp(hs.far, headTr);
    s += body(o, pal) + grp(head(o, pal, t, hs), headTr) + (ghost ? '' : hands(o, pal, t, tilt));
    if (q !== 1) s = `<g transform="scale(${(2 - q).toFixed(4)} ${q.toFixed(4)})">${s}</g>`;   // thun / giãn quanh chân
    return `<g transform="translate(${n(x + m.dx * sc)} ${n(y - m.bob * sc + float)}) rotate(${m.lean * (o.flip ? -1 : 1)}) scale(${(o.flip ? -1 : 1) * sc} ${sc})"${ghost ? ` opacity="${o.opacity ?? .85}"` : ''}>${s}</g>`;
  }

  root.flatChar = flatChar;
  // rãnh khẩu hình từ scripts/lipsync.py: { fps, start, mouths: 'rrsmw…' }
  const CODE = { r: 'rest', s: 'small', m: 'mid', w: 'wide', o: 'round', t: 'teeth' };
  const mouthAt = (track, t) => { const c = track.mouths[Math.floor((t - (track.start || 0)) * track.fps + 1e-3)]; return c && c !== '-' ? CODE[c] : undefined; };   // undefined = im lặng, trả miệng về biểu cảm

  root.FLAT = { speaker: null, act, check, mouthAt, exprs: EXPRS, poses: POSES, mouths: MOUTHS, builds: Object.keys(BUILD), options: OPTS,
    headY: (o) => HEAD_Y + 220 * (1 - buildOf(o)[1]), kit: { INK, LW, n, shape, line, ell, grp, shade, uid },
    D, LW, INK, BODY_H, HEAD_Y, MOTION, hairKinds: Object.keys(HAIR), hand: (x, y, skin, rot = 0, flip = false, sc = 1) => hand(x, y, { skin }, 0, rot, flip, sc) };
})(typeof window !== 'undefined' ? window : globalThis);
