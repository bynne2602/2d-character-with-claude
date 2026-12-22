// =========================================================
//  FLAT BUG — côn trùng và con vật nhỏ, cùng nét mực, màu phẳng với pegflat.js (nạp pegflat.js trước).
//
//  flatBug(x, y(mặt đất), sc, o)   — nhìn ngang, đầu hướng phải (flip: true để quay trái)
//    o.kind : scorpion | bee | wasp | ant | roach | fly | ladybug | spider | mosquito | beetle | caterpillar | butterfly
//    o.expr : normal | happy | angry | scared | sad | sleepy | dead
//    o.walk : chân bước lệch pha ; o.fly : bay (vỗ cánh, chân buông, nhấp nhô)
//    o.queen: vương miện ; o.color / o.color2 : đổi màu chính / phụ
//    o.fine : mặc định true (đốm sáng, mảng tối phẳng) ; o.look, o.blink, o.talk, o.seed, o.t, o.tilt
//  Cỡ chuẩn: thân dài khoảng 200–260 đơn vị ở sc = 1; đặt cạnh nhân vật 440 đơn vị thì tự chọn sc theo cảnh.
// =========================================================
(function (root) {
  const { INK, n, shape, line, ell, grp, shade, uid } = root.FLAT.kit;
  const LW = 8, sin = Math.sin, TAU = Math.PI * 2;
  const EXPRS = ['normal', 'happy', 'angry', 'scared', 'sad', 'sleepy', 'dead'];

  // hai mắt to sát nhau, đặt theo đầu
  function eyes(cx, cy, r, o, t, lidC) {
    const e = o.expr || 'normal', look = o.look ?? 2, sd = o.seed || 5, x1 = cx - r * .82, x2 = cx + r * .82;
    const blink = o.blink ?? (((t * 1000 + sd * 911) | 0) % 3800) < 130;
    const lw = Math.max(3.5, r * .3);
    if (e === 'dead') return [x1, x2].map(x => ell(x, cy, r, r, '#fff', lw) + line(`M${n(x - r * .45)} ${n(cy - r * .45)} l${n(r * .9)} ${n(r * .9)} m0 ${n(-r * .9)} l${n(-r * .9)} ${n(r * .9)}`, lw * .9)).join('');
    if (e === 'happy' || e === 'sleepy' || (blink && e !== 'scared')) { const k = e === 'happy' ? -1 : 1; return [x1, x2].map(x => ell(x, cy, r, r, lidC, lw) + line(`M${n(x - r * .55)} ${n(cy - k * r * .1)} q${n(r * .55)} ${n(k * r * .7)} ${n(r * 1.1)} 0`, lw)).join(''); }
    const p = e === 'scared' ? r * .26 : r * .5;
    let s = [x1, x2].map(x => ell(x, cy, r, r * 1.08, '#fff', lw) + ell(x + look * r * .1, cy + (e === 'sad' ? r * .2 : 0), n(p), n(p * 1.1), INK) + ell(x + look * r * .1 + p * .35, cy - p * .4, n(p * .34), n(p * .34), '#fff')).join('');
    if (e === 'angry' || e === 'sad') {   // mí che chéo
      const a = e === 'angry' ? 1 : -1, id = uid('be');
      s += `<clipPath id="${id}"><circle cx="${n(x1)}" cy="${n(cy)}" r="${n(r)}"/><circle cx="${n(x2)}" cy="${n(cy)}" r="${n(r)}"/></clipPath><g clip-path="url(#${id})"><path d="M${n(x1 - r)} ${n(cy - r * 1.3)} H${n(cx)} V${n(cy - r * (a > 0 ? .05 : .75))} L${n(x1 - r)} ${n(cy - r * (a > 0 ? .75 : .05))}Z M${n(x2 + r)} ${n(cy - r * 1.3)} H${n(cx)} V${n(cy - r * (a > 0 ? .05 : .75))} L${n(x2 + r)} ${n(cy - r * (a > 0 ? .75 : .05))}Z" fill="${lidC}"/></g>`
        + line(`M${n(x1 - r)} ${n(cy - r * (a > 0 ? .8 : .1))} L${n(cx - 1)} ${n(cy - r * (a > 0 ? .08 : .8))} M${n(x2 + r)} ${n(cy - r * (a > 0 ? .8 : .1))} L${n(cx + 1)} ${n(cy - r * (a > 0 ? .08 : .8))}`, lw * 1.1);
    }
    return s;
  }
  function mouth(x, y, w, o, t) {
    const e = o.expr || 'normal';
    if (o.talk && Math.floor(t * 12) % 3) return ell(x, y, w * .55, w * (Math.floor(t * 12) % 2 ? .6 : .35), '#8a2f2a', 4);
    if (e === 'happy') return shape(`M${x - w * .7} ${y - 3} Q${x} ${y} ${x + w * .7} ${y - 4} Q${x + w * .4} ${y + w * .8} ${x} ${y + w * .75} Q${x - w * .5} ${y + w * .6} ${x - w * .7} ${y - 3}Z`, '#8a2f2a', 4);
    if (e === 'angry' || e === 'sad') return line(`M${x - w * .6} ${y + 4} Q${x} ${y - 6} ${x + w * .6} ${y + 3}`, 4.5);
    if (e === 'scared') return line(`M${x - w * .8} ${y} q${w * .2} -6 ${w * .4} 0 t${w * .4} 0 t${w * .4} 0 t${w * .4} 0`, 4);
    return '';
  }

  // chân: gốc (x, y) -> gối -> bàn chân ở mặt đất; hai chân kề nhau lệch nửa nhịp
  function legs(roots, o, t, c, w = 8, reach = 1) {
    return roots.map(([x, y, dx, dy], i) => {
      const ph = t * 7 + i * Math.PI * (i % 2 ? 1 : .15), a = o.walk && !o.fly ? sin(ph) * 13 : 0, lift = o.walk && !o.fly ? Math.max(0, Math.cos(ph)) * 11 : 0;
      const gy = o.fly ? y + 26 : -(LW / 2) - lift, fx = o.fly ? x - 16 + dx * .35 : x + dx * reach + a, kx = x + dx * .62 + a * .5, ky = o.fly ? y + 12 : y + (dy ?? -10);
      const d = `M${n(x)} ${n(y)} L${n(kx)} ${n(ky)} L${n(fx)} ${n(gy)} l${dx >= 0 ? 8 : -8} 0`;
      return line(d, w + 7) + line(d, w * .55 + 1, c);
    }).join('');
  }
  const wing = (x, y, len, wid, rot, c = '#e4f1f6', op = .82) => grp(shape(`M0 0 C${len * .15} ${-wid} ${len * .8} ${-wid * 1.15} ${len} ${-wid * .3} C${len * 1.05} ${wid * .35} ${len * .4} ${wid * .55} 0 0Z`, c, 6, ` fill-opacity="${op}"`) + line(`M8 -3 Q${len * .45} ${-wid * .5} ${len * .8} ${-wid * .35} M14 0 Q${len * .4} ${wid * .05} ${len * .66} ${wid * .08}`, 3, INK, ' opacity=".35"'), `translate(${x} ${y}) rotate(${n(rot)})`);
  const flap = (o, t) => o.fly ? (Math.floor(t * 24) % 2 ? 26 : -20) : 0;
  const antenna = (x, y, dx, dy, t, w = 5) => { const k = sin(t * 3 + x) * 4; return line(`M${x} ${y} Q${n(x + dx * .3)} ${n(y + dy)} ${n(x + dx)} ${n(y + dy + k)}`, w); };
  // khối thân: màu phẳng, mảng tối ở bụng, vệt sáng ở lưng; inner = hoa văn cắt theo thân
  function blob(d, c, o, inner = '', sheen = '') {
    const id = uid('bb'), fine = o.fine !== false;
    return `<clipPath id="${id}"><path d="${d}"/></clipPath><path d="${d}" fill="${c}"/><g clip-path="url(#${id})">${inner}${fine ? `<path d="${d}" fill="none" stroke="${INK}" stroke-opacity=".17" stroke-width="30" transform="translate(-3 9)"/>` : ''}</g>` + (fine && sheen ? line(sheen, 6, '#ffffff', ' opacity=".45"') : '') + line(d, LW);
  }
  const E = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 1 ${cx + rx} ${cy} A${rx} ${ry} 0 1 1 ${cx - rx} ${cy}Z`;
  const crown = (x, y, s = 1, r = 0) => grp(shape('M-24 0 L-29 -30 L-13 -16 L0 -38 L13 -16 L29 -30 L24 0Z', '#ffd23f', 6) + ell(0, -9, 4, 4, '#e2574c'), `translate(${x} ${y}) rotate(${r}) scale(${s})`);
  const six = (x, y, gap = 24, spread = 34) => [[x - gap, y, -spread], [x, y, -6], [x + gap, y, spread * .8]];

  const KIND = {
    scorpion(o, t) {
      const c = o.color || '#d08a2e', d = shade(c, -.28), sw = sin(t * 2.4) * 4, cl = sin(t * 5) * (o.expr === 'angry' ? 9 : 3);
      let tail = ''; const pts = [[-104, -62, 22], [-130, -92, 20], [-140, -128, 18], [-126, -160, 17], [-98, -178, 16]];
      pts.forEach(([x, y, r], i) => tail += ell(x + sw * i * .5, y, r, r * .92, i % 2 ? d : c, 7) + ell(x + sw * i * .5 - r * .25, y - r * .35, r * .28, r * .2, '#fff', 0, ' opacity=".45"'));
      tail += grp(shape('M-14 -12 C6 -22 26 -10 34 14 C38 26 36 34 32 40 C26 22 10 12 -10 12Z', d, 7), `translate(${n(-72 + sw * 2.4)} -186) rotate(${n(sw)})`);
      const claw = (x, y, s) => grp(line('M-58 14 Q-30 -8 -8 0', 21) + line('M-58 14 Q-30 -8 -8 0', 9, c) + shape('M-14 -14 C6 -30 40 -26 66 -10 C46 -10 34 -6 26 0 C38 2 50 8 58 18 C34 24 2 22 -14 12Z', c, 7) + line('M2 -14 q12 -6 24 -4', 4, '#fff', ' opacity=".45"'), `translate(${x} ${y}) rotate(${n(cl)}) scale(${s})`);
      return grp(claw(116, -74, .82), 'translate(4 -6)') + tail + legs([[-52, -40, -34, -8], [-20, -36, -20, -8], [14, -36, 14, -8], [44, -40, 30, -8]], o, t, d)
        + blob('M-104 -58 C-100 -92 -50 -104 0 -100 C46 -98 78 -84 82 -60 C80 -36 40 -28 -8 -28 C-62 -28 -100 -34 -104 -58Z', c, o, line('M-66 -104 Q-58 -64 -68 -24 M-32 -106 Q-24 -64 -34 -22 M4 -106 Q12 -64 2 -22', 5, d), 'M-46 -90 Q-10 -96 26 -90')
        + claw(120, -44, 1) + eyes(52, -98, 15, o, t, c) + mouth(70, -56, 12, o, t) + (o.queen ? crown(20, -100, .8, -6) : '');
    },
    bee(o, t, wasp) {
      const c = o.color || (wasp ? '#f0a91f' : '#f7bd2f'), k = o.color2 || '#2b2320', f = flap(o, t);
      const ab = wasp ? 'M-22 -72 C-46 -100 -104 -98 -146 -56 C-104 -40 -48 -40 -22 -72Z' : 'M-14 -74 C-26 -112 -92 -116 -122 -78 C-132 -62 -128 -52 -116 -46 C-82 -28 -26 -36 -14 -74Z';
      return line(wasp ? 'M-144 -57 l-20 5' : 'M-122 -60 l-22 6', 7) + legs(six(16, -44, 15, 26), o, t, k, 6) + wing(-4, -104, 104, 30, -158 - f, '#e4f1f6', .7)
        + blob(ab, c, o, ['-44', '-76', '-106'].map(x => `<path d="M${x} -124 q-12 50 0 100 h-15 q-12 -50 0 -100z" fill="${k}"/>`).join(''), wasp ? 'M-56 -84 q-20 -4 -36 4' : 'M-46 -98 q-22 -6 -40 6')
        + blob(E(16, -74, 36, 34), wasp ? k : shade(c, -.32), o, '', 'M2 -92 q10 -9 22 -7') + (wasp ? '' : line('M-2 -100 l-3 8 M12 -106 v8 M28 -102 l3 8', 4, shade(c, .4)))
        + wing(12, -104, 112, 34, -140 + f) + blob(E(70, -84, 35, 34), c, o, '', 'M52 -104 q8 -7 18 -7') + antenna(62, -114, 26, -30, t) + antenna(80, -114, 30, -20, t)
        + eyes(78, -90, 14, o, t, c) + mouth(86, -64, 11, o, t) + (o.queen ? crown(62, -114, .9, -8) : '');
    },
    wasp(o, t) { return KIND.bee(o, t, true); },
    ant(o, t) {
      const c = o.color || '#3a3036', ab = o.queen ? 'M-22 -62 C-34 -120 -120 -128 -154 -78 C-166 -38 -110 -18 -66 -26 C-38 -32 -24 -44 -22 -62Z' : 'M-24 -60 C-30 -98 -86 -106 -110 -72 C-120 -44 -84 -26 -56 -32 C-36 -36 -26 -46 -24 -60Z';
      const col = o.queen ? (o.color2 || '#c98a24') : c;
      return legs([[-10, -46, -44, -22], [10, -44, -4, -16], [28, -46, 40, -22]], o, t, c, 6) + blob(ab, col, o, o.queen ? line('M-60 -128 Q-48 -72 -62 -16 M-94 -128 Q-84 -72 -98 -16 M-126 -120 Q-120 -70 -130 -20', 5, shade(col, -.3)) : line('M-54 -110 Q-46 -66 -56 -24 M-82 -110 Q-76 -66 -86 -24', 4.5, shade(col, -.35)), 'M-52 -88 q-16 -6 -28 2')
        + ell(-16, -58, 9, 10, c, 7) + blob(E(14, -62, 28, 22), c, o, '', 'M4 -76 q9 -5 18 -2') + blob('M34 -78 C38 -112 92 -112 98 -76 C98 -52 76 -42 60 -46 C42 -48 32 -60 34 -78Z', c, o, '', 'M50 -96 q8 -6 18 -5')
        + line('M94 -62 q14 4 12 16 M88 -54 q8 8 2 16', 6.5) + line('M58 -106 L66 -136 L92 -146 M74 -106 L88 -130 L114 -132', 5.5) + eyes(70, -80, 13.5, o, t, c) + (o.queen ? crown(50, -108, .85, -10) : '');
    },
    roach(o, t) {
      const c = o.color || '#8a4a22', d = shade(c, -.25);
      return antenna(100, -66, 96, -64, t) + antenna(108, -58, 108, -34, t * 1.2) + legs([[-52, -30, -46, -10], [-8, -28, -24, -8], [40, -30, 32, -10]], o, t, d, 7)
        + line('M-118 -44 l-26 -8 M-116 -36 l-26 4', 6) + blob('M-128 -40 C-116 -78 -30 -90 40 -80 C74 -74 84 -56 80 -42 C70 -24 -20 -20 -76 -24 C-108 -26 -126 -30 -128 -40Z', c, o, line('M56 -84 Q-10 -52 -130 -40 M-60 -76 L-84 -34 M-24 -82 L-44 -30 M12 -84 L-4 -28', 4.5, d), 'M-40 -72 Q0 -78 34 -73')
        + blob('M48 -80 C76 -88 100 -74 100 -52 C98 -34 78 -26 56 -28 C44 -44 42 -64 48 -80Z', shade(c, .14), o, '', 'M62 -74 q10 -2 18 4') + blob(E(106, -48, 21, 20), c, o) + eyes(108, -56, 11.5, o, t, c) + mouth(114, -36, 9, o, t) + (o.queen ? crown(90, -76, .7, 0) : '');
    },
    fly(o, t) {
      const c = o.color || '#4a4e58', f = flap(o, t), red = o.color2 || '#c23a34';
      return legs(six(10, -40, 18, 30), o, t, '#2b2b30', 6) + wing(0, -88, 112, 32, -166 - f, '#e4f1f6', .6) + blob('M-8 -66 C-16 -102 -76 -104 -100 -66 C-104 -44 -70 -30 -40 -34 C-18 -38 -8 -50 -8 -66Z', c, o, line('M-38 -104 q10 40 0 76 M-66 -104 q8 38 -2 74', 5, shade(c, -.35)), 'M-36 -88 q-14 -3 -26 6')
        + blob(E(20, -68, 36, 32), shade(c, .12), o, line('M8 -104 v70 M26 -104 v70', 4, shade(c, -.25)), 'M4 -86 q10 -7 20 -6') + wing(10, -92, 116, 34, -150 + f, '#e4f1f6', .72)
        + blob(E(72, -72, 32, 32), c, o) + ell(66, -80, 20, 22, red, 7) + ell(60, -88, 5, 6, '#fff', 0, ' opacity=".5"') + grp(eyes(82, -76, 12.5, o, t, red), '') + line('M88 -46 q8 12 4 24', 9) + line('M88 -24 h10', 8) + antenna(80, -102, 12, -16, t, 4.5) + (o.queen ? crown(56, -100, .75, -8) : '');
    },
    ladybug(o, t) {
      const c = o.color || '#e0382e', k = o.color2 || '#26242a', f = flap(o, t);
      return legs([[-46, -24, -26, -4], [-6, -22, -8, -4], [36, -24, 20, -4]], o, t, k, 7) + (o.fly ? wing(-6, -92, 118, 36, -150 - f) + wing(8, -92, 112, 34, -120 + f) : '')
        + blob(E(72, -52, 32, 30), k, o, ell(72, -76, 9, 8, '#fff'), 'M56 -70 q8 -6 16 -6') + grp(blob('M-92 -26 C-98 -92 -44 -122 -4 -120 C44 -118 72 -82 68 -26 Q-12 -14 -92 -26Z', c, o, line('M-6 -122 Q-20 -70 -14 -10', 6) + [[-52, -78, 13], [-62, -42, 12], [-30, -48, 11], [22, -84, 13], [32, -46, 12], [6, -40, 9]].map(([x, y, r]) => ell(x, y, r, r * .95, k)).join(''), 'M-50 -100 q12 -9 26 -11'), o.fly ? 'rotate(-14 60 -30)' : '')
        + antenna(78, -80, 22, -24, t) + antenna(90, -76, 26, -12, t) + eyes(84, -58, 12.5, o, t, k) + (o.queen ? crown(70, -80, .7, 6) : '');
    },
    beetle(o, t) {
      const c = o.color || '#3b5a3f', k = shade(c, -.35);
      return legs([[-50, -26, -34, -8], [-4, -24, -10, -8], [42, -26, 30, -8]], o, t, k, 8) + blob('M-104 -30 C-104 -92 -48 -112 -4 -108 C32 -104 48 -76 46 -28 Q-28 -16 -104 -30Z', c, o, line('M52 -92 Q-30 -76 -108 -34 M-70 -50 L-60 -20 M-20 -70 L-12 -20', 4.5, k), 'M-56 -90 q18 -10 36 -9')
        + blob('M36 -90 C70 -98 88 -72 84 -30 Q60 -22 40 -28 C32 -48 30 -72 36 -90Z', shade(c, .14), o, '', 'M50 -80 q8 -2 14 6') + blob(E(96, -46, 24, 22), c, o) + shape('M104 -64 C122 -80 126 -112 112 -132 C146 -120 152 -76 122 -48Z', k, 7) + eyes(98, -52, 11.5, o, t, c) + mouth(106, -32, 9, o, t) + (o.queen ? crown(66, -92, .7, 6) : '');
    },
    spider(o, t) {
      const c = o.color || '#4a3b46', L = [[-18, -58, -96, -58], [-4, -60, -62, -66], [18, -60, 52, -66], [34, -58, 92, -58]];
      return grp(legs(L.map(([x, y, a, b]) => [x + 8, y, a * .82, b * .8]), o, t + .4, shade(c, -.3), 6), '') + blob('M-8 -70 C-14 -128 -92 -134 -118 -84 C-126 -42 -84 -22 -50 -28 C-22 -34 -8 -48 -8 -70Z', c, o, shape('M-66 -112 l12 18 l-12 14 l-12 -14z M-66 -80 l10 14 l-10 12 l-10 -12z', o.color2 || '#d8503f', 0), 'M-44 -108 q-14 -6 -28 0')
        + blob(E(26, -66, 42, 36), shade(c, .1), o, '', 'M6 -88 q12 -9 26 -7') + legs(L, o, t, c, 7) + line('M54 -42 q8 8 4 18 M40 -36 q6 8 2 18', 7) + eyes(40, -74, 14.5, o, t, c) + ell(18, -92, 5, 5, '#fff', 4) + ell(62, -94, 4.5, 4.5, '#fff', 4) + (o.queen ? crown(24, -100, .8, -4) : '');
    },
    mosquito(o, t) {
      const c = o.color || '#5a5560', f = flap(o, t), full = o.full;   // full: bụng no máu
      return legs([[-6, -72, -66, -44], [12, -70, -20, -40], [28, -72, 46, -44]], o, t, c, 3.5) + wing(0, -98, 104, 22, -164 - f, '#e4f1f6', .6)
        + (full ? blob('M-2 -86 C-22 -104 -92 -84 -112 -46 C-104 -28 -30 -36 -2 -70Z', '#c8322c', o, line('M-34 -100 l4 66 M-62 -92 l2 62 M-88 -78 l0 46', 4, '#7a1c1a'), 'M-36 -84 q-20 4 -34 14') : blob('M0 -86 C-30 -90 -84 -68 -118 -38 C-80 -40 -22 -54 0 -70Z', c, o, line('M-28 -92 l4 40 M-54 -84 l4 40 M-80 -70 l4 36', 6, '#d9d4c8')))
        + blob(E(16, -84, 24, 22), c, o, '', 'M8 -98 q8 -5 14 -2') + wing(12, -102, 108, 24, -146 + f, '#e4f1f6', .72) + line('M66 -72 L112 -28', 9) + line('M66 -72 L112 -28', 3, full ? '#c8322c' : '#8b8694') + blob(E(54, -86, 23, 22), c, o) + antenna(54, -108, 28, -16, t, 4) + antenna(66, -104, 32, -6, t, 4) + eyes(60, -92, 11.5, o, t, c) + (o.queen ? crown(44, -106, .6, -8) : '');
    },
    caterpillar(o, t) {
      const c = o.color || '#86bf4e', k = o.color2 || '#f2cf4a'; let s = '';
      for (let i = 0; i < 5; i++) { const x = -112 + i * 38, h = o.walk ? Math.max(0, sin(t * 6 - i * .9)) * 26 : 0; s += line(`M${x - 8} ${n(-22 - h * .6)} V-6 M${x + 10} ${n(-22 - h * .6)} V-6`, 10) + blob(E(x, n(-42 - h), 29, 30), i % 2 ? shade(c, .16) : c, o, ell(x, -56 - h, 7, 6, k), `M${x - 12} ${n(-60 - h)} q6 -6 12 -6`); }
      return s + line('M62 -92 q-4 -20 -16 -26 M88 -94 q4 -20 18 -24', 5.5) + ell(45, -120, 6, 6, k, 4.5) + ell(107, -120, 6, 6, k, 4.5) + blob(E(74, -62, 40, 38), c, o, '', 'M50 -84 q8 -8 18 -9') + eyes(80, -68, 14, o, t, c) + (mouth(86, -40, 12, o, t) || line('M78 -42 q8 6 16 0', 4.5)) + (o.queen ? crown(72, -98, .8) : '');
    },
    butterfly(o, t) {
      const c = o.color || '#f08a3c', k = o.color2 || '#ffd66b', a = o.fly ? .35 + .65 * Math.abs(sin(t * 9)) : .92 + .06 * sin(t * 2), g = -96;
      const w = (s, op) => `<g transform="translate(0 ${g}) scale(${n(a * s * 100) / 100} 1)">` + shape('M0 0 C-14 -70 -76 -108 -122 -86 C-142 -50 -98 -8 0 6Z', op, 7) + shape('M0 6 C-60 0 -104 22 -92 58 C-70 84 -18 58 0 14Z', shade(op, -.14), 7) + ell(-84, -58, 15, 13, k, 5) + ell(-46, -34, 9, 8, k, 4) + ell(-58, 34, 11, 10, k, 4.5) + '</g>';
      return w(-1, c) + w(1, c) + blob('M-13 -120 C-13 -132 13 -132 13 -120 L9 -46 Q0 -30 -9 -46Z', '#4a3b36', o, line('M-14 -88 h28 M-14 -70 h28', 4, '#2b2320')) + line('M-8 -156 q-10 -26 -28 -32 M8 -156 q10 -26 28 -32', 5) + ell(-37, -189, 5, 5, INK) + ell(37, -189, 5, 5, INK) + blob(E(0, -142, 27, 25), '#6a564c', o) + eyes(0, -146, 12, o, t, '#6a564c') + mouth(0, -127, 8, o, t) + (o.queen ? crown(0, -166, .7) : '');
    },
  };

  const warned = new Set();
  function checkBug(o) {
    const e = [];
    if (!KIND[o.kind]) e.push(`kind: không có "${o.kind}". Có: ${Object.keys(KIND).join(', ')}.`);
    if (o.expr && !EXPRS.includes(o.expr)) e.push(`expr: không có "${o.expr}". Có: ${EXPRS.join(', ')}.`);
    ['color', 'color2'].forEach(k => { if (o[k] && !/^#[0-9a-f]{6}$/i.test(o[k])) e.push(`${k}: "${o[k]}" không phải màu hex dạng #rrggbb.`); });
    return e;
  }
  function flatBug(x, y, sc, o = {}) {
    checkBug(o).forEach(m => { if (!warned.has(m)) { warned.add(m); if (typeof console !== 'undefined') console.warn('flatBug · ' + m); } });
    if (!KIND[o.kind]) return '';
    const p = Object.assign({}, o); ['color', 'color2'].forEach(k => { if (p[k] && !/^#[0-9a-f]{6}$/i.test(p[k])) delete p[k]; });
    const t = o.t || 0, dead = o.expr === 'dead';
    if (dead) { p.walk = p.fly = p.talk = false; }
    let s = KIND[o.kind](p, t);
    if (dead) s = grp(s, `translate(0 ${o.kind === 'scorpion' ? -204 : ['bee', 'wasp', 'fly', 'mosquito'].includes(o.kind) ? -152 : -124}) scale(1 -1)`);   // nằm ngửa, chân chổng lên
    const dy = p.fly ? sin(t * 5 + (o.seed || 0)) * 8 : p.walk ? -Math.abs(sin(t * 7)) * 3 : 0, dx = o.expr === 'scared' ? (Math.floor(t * 12) % 2 ? 2.5 : -2.5) : 0;
    return `<g transform="translate(${n(x + dx * sc)} ${n(y + dy * sc)}) scale(${o.flip ? -sc : sc} ${sc}) rotate(${n(o.tilt || 0)} 0 -60)">${s}</g>`;
  }
  root.flatBug = flatBug;
  root.BUG = { kinds: Object.keys(KIND), exprs: EXPRS, check: checkBug };
})(typeof window !== 'undefined' ? window : globalThis);
