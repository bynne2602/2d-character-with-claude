// ===== Riêng của tập này: bảng điểm hai phe, nhân vật, đồ vật, nền =====
const HUD = { a: ['Bà Sáu', '#a04a78'], b: ['Zombie', '#4f7a3a'], dv: '', day: 'NGÀY 1' };
// Đám đông: k là số thứ tự, old=true/false là hai phe. Zombie (Zs) có dáng riêng, không dùng hàm này.
pdef = KhoHinh['thanh-pho-lang-que'].damDong;

const zSAU70 = { hair: 'bun', hairC: '#d8d4cc', face: 'round', brows: 'thick', marks: ['wrinkles'], outfit: 'ao', shirt: '#a04a78', trim: '#ffd9e6', pattern: 'flowers', patternC: '#ffd9e6', pants: '#3a2e3a', skin: '#f2cba8', seed: 17 };
const baSau = (x, y, s, t, o) => C(zSAU70, x, y, s, t, o);
const NOI = l('M-62 -40q-34 0 -30 26M62 -40q34 0 30 26', 14) + p('M-62 -56H62V10Q58 40 0 40Q-58 40 -62 10z', '#8f9aa8', 8) + e_(0, -56, 66, 16, '#5a6470', 8) + l('M-40 -26V8', 8, '#fff', .5);
const nen = (t, a = '#e8a23a', b = '#dd9228') => rays(a, b, t);
// Mô phỏng sinh tồn nên có dòng này; xoá đi nếu video không cần.
window.CANH_BAO = ['Tình huống và nhân vật trong video là hư cấu.', 'Vui lòng không làm theo các tình huống nguy hiểm.'];
