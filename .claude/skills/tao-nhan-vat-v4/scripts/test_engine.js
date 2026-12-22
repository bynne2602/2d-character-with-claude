// Soát engine sau mỗi lần sửa:  node scripts/test_engine.js        (thêm --update để chấp nhận hình mới làm chuẩn)
const fs = require('fs'), path = require('path'), crypto = require('crypto');
const S = path.join(__dirname, '..');
require(path.join(S, 'engine/pegflat.js')); require(path.join(S, 'engine/flatbug.js'));
let fail = 0, count = 0; const bad = (m) => { fail++; console.error('✗ ' + m); };
const clean = (s) => s.replace(/\b(fb|fg|fh|bb|be)\d+/g, 'id');
const draw = (label, f) => { count++; try { const s = f(); if (!s || /NaN|undefined|null|\[object/.test(s)) bad(label + ': hình có giá trị hỏng'); return clean(s); } catch (e) { bad(label + ': ' + e.message); return ''; } };
console.warn = (m) => bad('cảnh báo ngoài dự kiến: ' + m);
const O = FLAT.options, base = { hair: 'short', shirt: '#7a9a6a', seed: 3, blink: false };

for (const fine of [false, true]) {
  for (const expr of FLAT.exprs) {
    for (const eyes of O.eyes) for (const level of [1, 2]) draw(`${expr}/${eyes}/${level}`, () => flatChar(0, 0, 1, { ...base, fine, expr, eyes, level, marks: O.marks, mustache: true, beard: 'long' }));
    const seen = new Set(); for (let i = 0; i < 24; i++) seen.add(draw('nói ' + expr, () => flatChar(0, 0, 1, { ...base, fine, expr, talk: true, t: 1 + i / 24 })));
    if (seen.size < 4) bad(`miệng không cử động khi nói với expr "${expr}"`);
  }
  for (const hair of FLAT.hairKinds) for (const hat of [undefined, ...O.hat]) draw(`${hair}/${hat}`, () => flatChar(0, 0, 1, { ...base, fine, hair, hat, scarf: '#d63c33' }));
  for (const build of FLAT.builds) { for (const pose of FLAT.poses) draw(`${build}/${pose}`, () => flatChar(0, 0, 1, { ...base, fine, build, pose, tilt: 12 })); for (const outfit of O.outfit) for (const pattern of [undefined, ...O.pattern]) draw(`${build}/${outfit}/${pattern}`, () => flatChar(0, 0, 1, { ...base, fine, build, outfit, pattern, details: O.details })); }
  for (const face of O.face) for (const nose of O.nose) for (const brows of O.brows) draw(`${face}/${nose}/${brows}`, () => flatChar(0, 0, 1, { ...base, fine, face, nose, brows }));
}
for (const kind of BUG.kinds) for (const expr of BUG.exprs) for (const m of [{}, { walk: true }, { fly: true }, { talk: true, queen: true }]) draw(`${kind}/${expr}`, () => flatBug(0, 0, 1, { kind, expr, t: 1.2, ...m }));

// khuyên tai phải hiện với mọi kiểu tóc; tay trên mặt phải nghiêng theo đầu
for (const hair of FLAT.hairKinds) if (flatChar(0, 0, 1, { ...base, hair, marks: ['earring'] }).length === flatChar(0, 0, 1, { ...base, hair }).length) bad('khuyên tai mất với tóc ' + hair);
FLAT.speaker = 'F'; if (clean(flatChar(0, 0, 1, { ...base, voice: 'F', t: 1 })) === clean(flatChar(0, 0, 1, { ...base, voice: 'M', t: 1 }))) bad('voice không bật miệng'); FLAT.speaker = null;
// chuyển tiếp: 5 khung sau mốc đổi phải khác nhau, sau đó đứng yên
const K = [{ at: 0, expr: 'normal' }, { at: 1, expr: 'happy', pose: 'wave' }], at = (f) => JSON.stringify({ ...FLAT.act(K, 1 + f / 24), t: 0 });
if (new Set([0, 1, 2, 3, 4].map(at)).size < 5) bad('chuyển tiếp thiếu khung'); if (at(5) !== at(20)) bad('chuyển tiếp không dừng');
// soát khai báo phải bắt được lỗi
[{ hair: 'xx' }, { pose: 'dance' }, { expr: 'zz' }, { shirt: 'red' }, { maks: [] }].forEach(o => { if (!FLAT.check(o).length) bad('không bắt được lỗi ' + JSON.stringify(o)); });

// nhân vật mẫu không được đổi hình ngoài ý muốn
const chars = JSON.parse(fs.readFileSync(path.join(S, 'examples/chars.json'), 'utf8')), snap = {}, F = path.join(S, 'examples/snapshot.json');
for (const c of chars) { const h = crypto.createHash('sha1'); if (c.bug) BUG.exprs.forEach(expr => h.update(clean(flatBug(0, 0, 1, { ...c.bug, expr, t: 1 })))); else { const e = FLAT.check(c.def); if (e.length) bad(c.name + ': ' + e); FLAT.exprs.forEach(expr => h.update(clean(flatChar(0, 0, 1, { ...c.def, expr, t: 1, blink: false })))); FLAT.poses.forEach(pose => h.update(clean(flatChar(0, 0, 1, { ...c.def, pose, t: 1, blink: false })))); } snap[c.name] = h.digest('hex').slice(0, 12); }
if (process.argv.includes('--update')) { fs.writeFileSync(F, JSON.stringify(snap, null, 1) + '\n'); console.log('Đã cập nhật hình chuẩn'); }
else { const old = fs.existsSync(F) ? JSON.parse(fs.readFileSync(F, 'utf8')) : {}; for (const k in snap) if (old[k] !== snap[k]) bad(`hình của "${k}" đã đổi so với chuẩn (đúng ý thì chạy lại với --update)`); }
console.log(fail ? `${fail} lỗi / ${count} hình` : `Đạt: ${count} hình, không lỗi`); process.exit(fail ? 1 : 0);
