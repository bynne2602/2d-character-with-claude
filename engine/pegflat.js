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
// =========================================================
(function (root) {
  const D = 200, R = 100, LW = 9, INK = '#17120f';
  const BODY_H = 220, HEAD_Y = -(BODY_H + 88);          // tâm đầu so với chân
  const FX = 16, EY = 16, XL = FX - 30, XR = FX + 30;   // mặt lệch phải (góc 3/4)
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
        + shape('M-21 -126 L-17 -154 L-8 -138 L0 -164 L8 -138 L17 -154 L21 -126Z', c, 7) + ell(0, -118, 29, 22, c, LW)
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
    bald: (c) => ({ ear: true, front: shape('M-99 -34 Q-116 2 -98 40 Q-82 22 -82 -4 Q-84 -24 -99 -34Z', c, 7) }),
  };
  const HAIR_ALIAS = { spiky: 'short' };

  // ---------------------------------------------------------------- khuôn_mặt()
  const EXPR_ALIAS = { calm: 'normal', smile: 'happy', stern: 'angry', binhthuong: 'normal', vui: 'happy', gian: 'angry', buon: 'sad', ngacnhien: 'surprised', so: 'scared' };
  function face(o, pal, t) {
    const M = o.marks || [], seed = o.seed || 7, look = o.look || 0;
    let e = EXPR_ALIAS[o.expr] || o.expr || 'normal';
    const blink = o.blink ?? (((t * 1000 + seed * 1337) | 0) % 4200) < 130;
    if (blink && ['normal', 'tired', 'angry', 'sad'].includes(e)) e = e === 'normal' || e === 'tired' ? 'closed' : e + 'Blink';
    const white = M.includes('browsWhite'), bc = white ? '#f4f1ea' : INK;
    const brow = (d, lw = 7) => (white ? line(d, lw + 6) : '') + line(d, lw, bc);
    const oval = (x) => ell(x, EY, 12, 16, '#fff') + ell(x + look, EY + 1, 7.5, 11, INK);
    const round = (x, pr) => ell(x, EY, 15, 15, '#fff', 5) + ell(x + look, EY, pr, pr, INK);
    const shut = (x) => line(`M${x - 13} ${EY + 2} Q${x} ${EY + 10} ${x + 13} ${EY + 2}`, 7);
    const lid = (x, k, tilt = 0) => { const ly = EY - 17 + 34 * k; return `<path d="M${x - 15} ${EY - 20} H${x + 15} V${ly - tilt} Q${x} ${ly - 3} ${x - 15} ${ly + tilt}Z" fill="${pal.skin}"/>` + line(`M${x - 14} ${ly + tilt} Q${x} ${ly - 3} ${x + 14} ${ly - tilt}`, 5.5); };
    const browAngry = brow(`M${XL - 17} ${EY - 36} L${XL + 12} ${EY - 22}`, 8) + brow(`M${XR + 17} ${EY - 36} L${XR - 12} ${EY - 22}`, 8);
    const browSad = brow(`M${XL - 15} ${EY - 22} L${XL + 12} ${EY - 33}`, 6.5) + brow(`M${XR + 15} ${EY - 22} L${XR - 12} ${EY - 33}`, 6.5);
    const browUp = [XL, XR].map(x => brow(`M${x - 12} ${EY - 31} Q${x} ${EY - 40} ${x + 12} ${EY - 31}`, 5.5)).join('');
    const MOUTH = '#8a2f2a';
    let s = '', ov = '', mouth = false;   // ov = ký hiệu cảm xúc, vẽ đè lên tóc
    // dấu trên da (dưới mắt)
    if (M.includes('freckles')) [[XL - 22, 27], [XL - 12, 34], [XL - 31, 35], [XR + 12, 27], [XR + 22, 33], [XR + 5, 35]].forEach(([x, y]) => s += ell(x, EY + y, 2.7, 2.7, '#c58a5c'));
    if (M.includes('stubble')) { const r = rnd(seed + 3); for (let i = 0; i < 22; i++) { const a = Math.PI * (.14 + .72 * r()), rr = 62 + r() * 22; s += ell(FX * .6 + Math.cos(a) * rr, 14 + Math.sin(a) * rr * .86, 2, 2, INK, 0, ' opacity=".55"'); } }
    if (M.includes('wrinkles')) s += line(`M${FX - 26} -52 q26 -7 52 0 M${FX - 18} -40 q18 -5 36 0 M${XL - 24} ${EY - 4} l-9 -4 M${XL - 24} ${EY + 6} l-9 4 M${XR + 24} ${EY - 4} l9 -4 M${XR + 24} ${EY + 6} l9 4`, 3.5, INK, ' opacity=".55"');
    if (M.includes('scar')) s += line(`M${XL - 26} ${EY - 26} l14 30 M${XL - 28} ${EY - 14} l10 -4 M${XL - 23} ${EY - 2} l10 -4`, 4, '#a8473a');
    switch (e) {
      case 'happy':
        [XL, XR].forEach(x => s += line(`M${x - 13} ${EY + 5} Q${x} ${EY - 13} ${x + 13} ${EY + 5}`, 7));
        s += ell(XL - 16, EY + 26, 12, 6.5, '#f08d86', 0, ' opacity=".6"') + ell(XR + 16, EY + 26, 12, 6.5, '#f08d86', 0, ' opacity=".6"');
        s += shape(`M${FX - 17} 44 Q${FX} 40 ${FX + 17} 44 Q${FX + 15} 70 ${FX} 70 Q${FX - 15} 70 ${FX - 17} 44Z`, MOUTH, 6) + ell(FX, 63, 8, 4.5, '#f08d86');
        mouth = true; break;
      case 'angry': case 'angryBlink':
        s += e === 'angry' ? oval(XL) + oval(XR) + lid(XL, .22, 4) + lid(XR, .22, -4) : shut(XL) + shut(XR);
        s += browAngry + line(`M${FX - 12} 58 Q${FX} 47 ${FX + 12} 58`, 6.5);
        ov += grp(line('M-11 -4 Q-4 -4 -4 -11 M4 -11 Q4 -4 11 -4 M11 4 Q4 4 4 11 M-4 11 Q-4 4 -11 4', 5.5, '#ff5244'), 'translate(70 -66)');
        mouth = true; break;
      case 'sad': case 'sadBlink':
        s += e === 'sad' ? oval(XL) + oval(XR) + lid(XL, .42, -4) + lid(XR, .42, 4) : shut(XL) + shut(XR);
        s += browSad + line(`M${FX - 10} 60 Q${FX} 52 ${FX + 10} 60`, 6);
        s += shape(`M${XL - 6} ${EY + 22} q9 14 0 22 q-9 -8 0 -22Z`, '#86cdf2', 4);
        mouth = true; break;
      case 'surprised':
        s += round(XL, 5) + round(XR, 5) + browUp + ell(FX, 58, 7, 9, MOUTH, 5);
        mouth = true; break;
      case 'scared':
        s += round(XL, 3.6) + round(XR, 3.6) + browSad + line(`M${FX - 17} 58 q4.2 -8 8.5 0 t8.5 0 t8.5 0 t8.5 0`, 5.5);
        ov += line('M-72 -8 v24 M-62 -14 v32 M-52 -8 v24', 4.5, '#6f7fe0');   // vạch sợ nằm cạnh tai
        ov += shape('M104 -44 q11 17 0 27 q-11 -10 0 -27Z', '#86cdf2', 4);
        mouth = true; break;
      case 'squeeze':   // nhắm tịt mắt >  <  (sợ, đau)
        s += line(`M${XL - 11} ${EY - 9} L${XL + 9} ${EY} L${XL - 11} ${EY + 9} M${XR + 11} ${EY - 9} L${XR - 9} ${EY} L${XR + 11} ${EY + 9}`, 6.5) + browSad + line(`M${FX - 17} 58 q4.2 -8 8.5 0 t8.5 0 t8.5 0 t8.5 0`, 5.5);
        ov += line('M-72 -8 v24 M-62 -14 v32 M-52 -8 v24', 4.5, '#6f7fe0') + shape('M104 -44 q11 17 0 27 q-11 -10 0 -27Z', '#86cdf2', 4);
        mouth = true; break;
      case 'tired': s += oval(XL) + oval(XR) + lid(XL, .5) + lid(XR, .5); break;
      case 'closed': s += shut(XL) + shut(XR); break;
      case 'hollow':
        s += ell(XL, EY, 15, 19, '#0b1412') + ell(XR, EY, 15, 19, '#0b1412') + ell(XL, EY + 2, 3.4, 3.4, '#e8fbff') + ell(XR, EY + 2, 3.4, 3.4, '#e8fbff');
        s += line(`M${FX - 7} 58 q7 -5 14 0`, 4.5, '#0b1412'); mouth = true; break;
      default: s += oval(XL) + oval(XR);
    }
    if (white && !['angry', 'angryBlink', 'sad', 'sadBlink', 'surprised', 'scared'].includes(e)) s += brow(`M${XL - 15} ${EY - 27} L${XL + 12} ${EY - 25}`, 8) + brow(`M${XR + 15} ${EY - 27} L${XR - 12} ${EY - 25}`, 8);
    // miệng: mặc định không vẽ — chỉ bật khi đang nói
    if (!mouth && o.talk) { const open = (Math.sin(t * 17) + Math.sin(t * 23.3)) > .2; s += open ? ell(FX, 58, 8, 8, MOUTH, 5) : line(`M${FX - 7} 58 h14`, 5.5); }
    if (M.includes('glasses')) s += [XL, XR].map(x => ell(x, EY + 1, 23, 23, '#cfe4ff', 5.5, ' fill-opacity=".18"')).join('') + line(`M${XL + 23} ${EY - 2} q${(XR - XL) / 2 - 23} -7 ${XR - XL - 46} 0 M${XL - 23} ${EY - 2} L-96 ${EY - 10}`, 5.5);
    if (M.includes('mole')) s += ell(FX + 28, 52, 3.6, 3.6, INK);
    if (M.includes('bandaid')) s += grp(shape('M-21 -9 h42 a4 4 0 0 1 4 4 v10 a4 4 0 0 1 -4 4 h-42 a4 4 0 0 1 -4 -4 v-10 a4 4 0 0 1 4 -4z', '#f1dcae', 5) + ell(-5, 0, 2, 2, INK) + ell(5, 0, 2, 2, INK), `translate(${XR + 15} ${EY + 37}) rotate(-24)`);
    if (o.mustache) s += shape(`M${FX - 27} 52 Q${FX - 13} 40 ${FX} 48 Q${FX + 13} 40 ${FX + 27} 52 Q${FX} 56 ${FX - 27} 52Z`, o.mustacheC || pal.hair, 5);
    if (o.beard) {
      const bd = o.beard === 'goatee' ? `M${FX - 15} 64 Q${FX} 58 ${FX + 15} 64 Q${FX + 10} 104 ${FX + 2} 128 Q${FX - 10} 104 ${FX - 15} 64Z`
        : `M${FX - 40} 56 Q${FX} 46 ${FX + 40} 56 Q${FX + 32} 124 ${FX + 4} 172 Q${FX - 32} 124 ${FX - 40} 56Z`;
      s += shape(bd, o.beardC || '#efece4', 7);
    }
    return [s, ov];
  }

  // ---------------------------------------------------------------- đầu()
  function head(o, pal, t, hs) {
    let h = hs.back || '';
    const ear = ell(-97, 12, 14, 16, pal.skin, LW) + ((o.marks || []).includes('earring') ? ell(-104, 32, 6, 6, '#e0b83a', 4) : '');
    if (hs.ear) h += ear;
    h += `<circle r="${R}" fill="${pal.skin}" stroke="${INK}" stroke-width="${LW}"/>`;
    const [f, ov] = face(o, pal, t);
    h += f + (hs.front || '') + (hs.earOver ? ear : '');
    if (o.headband) h += shape('M-100 -30 Q0 -60 99 -34 L100 -16 Q0 -42 -101 -10Z', o.headband, 7);
    return h + ov;
  }

  // ---------------------------------------------------------------- thân()
  // dáng lật đật: vai hẹp bo tròn, phình dần xuống. Đáy hơi gợn: lệch nhẹ ~3 px giữa hai múi (như nét vẽ tay) — không thẳng tắp, không bo tròn, không lồi lõm mạnh
  const BODY = 'M-44 -222 C-58 -222 -63 -210 -65 -192 C-69 -130 -78 -84 -78 -44 C-78 -18 -70 -1 -50 3 C-36 5 -22 5 -10 2 C-2 0 6 0 14 1 C28 3 40 4 52 3 C68 1 78 -18 78 -44 C78 -84 69 -130 65 -192 C63 -210 58 -222 44 -222Z';
  const band = (y, h, sag = 5) => `M-95 ${y} Q0 ${y + sag} 95 ${y} V${y + h} Q0 ${y + h + sag} -95 ${y + h}Z`;
  function body(o, pal) {
    const cid = uid('fb'), det = o.details || [], bx = 8, ao = o.outfit === 'ao';
    const trim = o.trim || shade(pal.shirt, -.24), sash = o.sash || (ao ? shade(pal.shirt, -.42) : null);
    let s = `<clipPath id="${cid}"><path d="${BODY}"/></clipPath><path d="${BODY}" fill="${pal.shirt}"/><g clip-path="url(#${cid})">`;
    // quần (dải tối thay chân) + viền gấu áo
    if (!o.ghost) s += `<rect x="-95" y="-38" width="190" height="60" fill="${pal.pants}"/>` + line('M-95 -38 H95', 6.5) + line('M-95 -49 H95', 5, shade(pal.shirt, .3));   // dải chân: mép trên thẳng
    if (det.includes('thocam')) { const tc = o.thocam || ['#b3241b', '#e0b84a', '#f0e8d8']; s += `<path d="${band(-104, 18)}" fill="${tc[0]}"/><path d="${band(-86, 5)}" fill="${tc[1]}"/>`; for (let q = -60; q < 70; q += 20) s += `<path d="M${q} ${n(-98 + 2.5 * (1 - (q / 95) ** 2))} l7 6 l-7 6 l-7 -6z" fill="${tc[2]}"/>`; }
    if (ao) {   // áo cài chéo: vạt trái đè vạt phải, viền cổ khác màu
      const r = `M${bx + 42} -228 L${bx + 12} -176`, l = `M-34 -228 L${bx + 28} -146`;
      s += shape(`M-24 -228 L${bx + 40} -228 L${bx + 12} -176Z`, pal.inner, 6) + line(r, 20) + line(r, 11, trim) + line(l, 20) + line(l, 11, trim) + line(`M${bx + 28} -146 V-40`, 6);
      [-126, -66].forEach(y => s += line(`M${bx + 19} ${y} h18`, 6, '#eadcb4'));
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
    return s + '</g>' + line(BODY);
  }

  // ---------------------------------------------------------------- bàn_tay()
  // nét mảnh hơn thân (6 px), hình nắm tay hơi méo có u ngón cái — không tròn vo
  // khối tròn méo nhẹ (không tròn vo, không lồi lõm mạnh) + nét ngón cái ngắn, mảnh
  const HAND = 'M-15 -9 C-11 -14 -4 -15.5 2 -14.5 C8 -13.5 13 -11 15.5 -6 C18 -1 17 6 13.5 10.5 C10 14.5 4 16 -2 15 C-8 14 -13.5 10.5 -16 5 C-18 0 -18 -5 -15 -9Z';
  const CREASE = 'M-7.5 -8 Q-2.5 -3 -3.5 3.5';
  // hand(x, y, pal, _, rot, flip, sc): flip = tay bên trái (lật gương), sc = phóng to cho cận cảnh
  const hand = (x, y, pal, _g, rot = 0, flip = false, sc = 1) => grp(shape(HAND, pal.skin, n(5.5 / sc)) + line(CREASE, n(3.2 / sc)), `translate(${n(x)} ${n(y)}) rotate(${n(rot)}) scale(${flip ? -sc : sc} ${sc})`);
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
  const aura = (o, t) => o.pose === 'lantern' ? glow(88, -62, 240, t) : o.pose === 'torch' ? glow(84, -248, 250, t) : '';   // quầng sáng nằm SAU nhân vật, nét vẫn phẳng
  function hands(o, pal, t) {
    const pf = Object.assign({}, pal, { skin: shade(pal.skin, -.04) });   // tay đè lên mặt: tông da sẫm hơn một chút để tách khỏi mặt
    const hx = 88, hy = -128;
    switch (o.pose || 'idle') {
      case 'lantern': return line(`M${hx - 15} ${hy + 40} Q${hx} ${hy - 12} ${hx + 15} ${hy + 40}`, 5)
        + shape(`M${hx - 19} ${hy + 50} Q${hx - 27} ${hy + 76} ${hx - 17} ${hy + 96} H${hx + 17} Q${hx + 27} ${hy + 76} ${hx + 19} ${hy + 50}Z`, '#ffe08a', 7)
        + flame(hx, hy + 92, .42, t)
        + shape(`M${hx - 15} ${hy + 38} h30 l6 13 h-42z`, '#4d525c', 7) + shape(`M${hx - 21} ${hy + 96} h42 v12 h-42z`, '#4d525c', 7)
        + hand(hx, hy, pal, true);
      case 'torch': return stick(`M${hx + 6} ${hy + 76} L${hx - 4} ${hy - 92}`, '#8a5a34') + shape(`M${hx - 18} ${hy - 110} h28 l-4 26 h-20z`, '#5a4636', 7) + flame(hx - 4, hy - 106, 1, t) + hand(hx, hy, pal, true);
      case 'staff': return stick(`M${hx + 12} -6 L${hx - 10} -338`, '#9a6a3c') + hand(hx, hy, pal, true);
      case 'point': return line(`M${hx + 8} ${hy - 18} L${hx + 40} ${hy - 31}`, 18) + line(`M${hx + 8} ${hy - 18} L${hx + 40} ${hy - 31}`, 9, pal.skin) + hand(hx + 2, hy - 16, pal, false, -20);
      case 'wave': { const w = Math.sin(t * 9); return line(`M${hx + 54} ${hy - 126} q10 10 6 24 M${hx + 68} ${hy - 134} q14 14 8 36`, 4.5, INK, ` opacity="${n(.35 + .35 * Math.abs(w))}"`) + hand(hx + 28 + w * 7, hy - 112 - Math.abs(w) * 6, pal, false, 60 + w * 14); }
      case 'mouth': return hand(FX - 2, HEAD_Y + 62, pf, 0, -35, true, 1.05) + hand(FX + 16, HEAD_Y + 68, pf, 0, 30, false, 1.05);   // hai bàn tay chồng lên miệng
      case 'chest': return hand(-24, -150, pal, 0, -20, true) + hand(38, -150, pal, 0, 20);
      // ---- động tác mới ----
      case 'think': return hand(FX + 34, HEAD_Y + 96, pf, 0, -35);                                         // chống cằm
      case 'scratch': { const k = Math.floor(t * 12) % 2; return hand(-104 + k * 4, HEAD_Y - 52 + k * 6, pal, 0, 130 + k * 12, true)   // gãi đầu
          + fx(`M-150 ${HEAD_Y - 80} l-10 -8 M-152 ${HEAD_Y - 58} l-14 0 M-146 ${HEAD_Y - 36} l-10 8`, .6); }
      case 'facepalm': return hand(FX + 18, HEAD_Y + EY + 2, pf, 0, -25, false, 1.4);   // một tay úp lên mắt phải, mắt trái vẫn thấy
      case 'coverEyes': return hand(XL + 8, HEAD_Y + EY + 2, pf, 0, -55, true, 1.35) + hand(XR - 8, HEAD_Y + EY + 4, pf, 0, 50, false, 1.35);   // hai tay tròn chụm giữa sống mũi, che kín hai mắt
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
      default: return '';
    }
  }

  // ---------------------------------------------------------------- chuyển động chuẩn (24 khung/giây)
  const MOTION = {
    walk(t) { const p = ((t * 24) % 20) / 20; return { bob: Math.abs(Math.sin(p * Math.PI * 2)) * 11, lean: 4 }; },           // 20 khung/chu kỳ, thân nhún 2 nhịp, hơi nghiêng người
    nod(t) { const k = [0, 20, 0, 20, 0, 0, 0, 0]; return { tilt: k[Math.floor(t * 24 / 3) % k.length] }; },                  // 20° quanh trục cổ, mỗi nhịp giữ 3 khung
    shiver(t) { const k = [0, -5, 4, -4, 5]; return { dx: k[Math.floor(t * 24 / 2) % k.length] }; },                          // 5 khoá, cách 2 khung, giữ cứng
  };

  function flatChar(x, y, sc, o = {}) {
    const t = o.t || 0, ghost = !!o.ghost;
    const pal = {
      skin: ghost ? '#dcebee' : (o.skin || '#f7d8c0'), shirt: ghost ? '#bcd3d8' : (o.shirt || '#6b5a48'),
      pants: o.pants || '#2e2c30', hair: ghost ? '#2c3f46' : (o.hairC || '#2a1c16'), inner: ghost ? '#e6f2f4' : '#f4ecd9',
    };
    const kind = HAIR[o.hair] ? o.hair : (HAIR_ALIAS[o.hair] || (o.hair ? 'short' : 'none'));
    const hs = HAIR[kind](pal.hair, o);
    const m = Object.assign({ bob: 0, lean: 0, dx: 0, tilt: 0 }, o.walk ? MOTION.walk(t) : null, o.shiver ? MOTION.shiver(t) : null);
    const float = ghost ? Math.sin(t * 1.7 + (o.seed || 0)) * 8 : 0;
    const headTr = `translate(0 ${HEAD_Y}) rotate(${n((o.tilt || 0) + m.tilt)} 0 96)`;
    let s = ghost ? '' : aura(o, t);
    if (hs.far) s += grp(hs.far, headTr);
    s += body(o, pal) + grp(head(o, pal, t, hs), headTr) + (ghost ? '' : hands(o, pal, t));
    return `<g transform="translate(${n(x + m.dx * sc)} ${n(y - m.bob * sc + float)}) rotate(${m.lean * (o.flip ? -1 : 1)}) scale(${(o.flip ? -1 : 1) * sc} ${sc})"${ghost ? ` opacity="${o.opacity ?? .85}"` : ''}>${s}</g>`;
  }

  root.flatChar = flatChar;
  root.FLAT = { D, LW, INK, BODY_H, HEAD_Y, MOTION, hairKinds: Object.keys(HAIR), hand: (x, y, skin, rot = 0, flip = false, sc = 1) => hand(x, y, { skin }, 0, rot, flip, sc) };
})(typeof window !== 'undefined' ? window : globalThis);
