// اسم إسماعيل عرابي مرسوم حرفًا حرفًا، ليس نصًا بخط.
// كل حرف مسار (نقاط، والرقم الثالث نصف قطر الانحناء)، يمرّ عليه قلم قصبة بيضاوي له عرض وسُمك وزاوية.
// تغيير زاوية القلم يغيّر ثخانة الحروف كلها، كما في الخط العربي.
const B = 660;
export const AR = {
  box: [0, -575, 1780, 1650],
  strokes: [
    { p: [[1655, -500], [1655, 30]] },
    { p: [[1708, 150], [1622, 150, 42], [1622, 232, 42], [1712, 232]], k: .52 }, { p: [[1735, 226], [1585, 262]], k: .52 },
    { p: [[1520, -190], [1520, 0, 80], [1050, 0]] }, { p: [[1385, -190], [1385, 0]] }, { p: [[1250, -190], [1250, 0]] },
    { c: [1060, -98, 100], k: .88 },
    { p: [[1080, 0], [860, 0, 120], [860, -500]] },
    { p: [[725, -240], [580, -240, 100], [580, 0]] }, { p: [[755, 0], [290, 0]] }, { p: [[430, -190], [430, 0]] },
    { p: [[285, -500], [285, 168, 112], [60, 168, 112], [60, -40]] },
    { d: [515, 172] }, { d: [385, 172] },
    { p: [[1655, B - 240], [1510, B - 240, 100], [1510, B]] }, { p: [[1690, B], [1295, B, 125], [1295, B + 185, 68], [1165, B + 185]] },
    { p: [[1075, B - 490], [1075, B + 30]] },
    { p: [[930, B - 190], [930, B, 80], [60, B, 170], [60, B + 340, 170], [1690, B + 340]] },
    { d: [930, B + 168] }, { d: [455, B + 170] }, { d: [325, B + 170] },
  ],
};
const s = (x) => ({ p: [[x + 150, -225], [x, -225, 56], [x, -112, 56], [x + 150, -112, 56], [x + 150, 0, 56], [x - 5, 0]] });
const a = (x) => [{ p: [[x + 200, 38], [x + 200, -225, 85], [x, -225, 105], [x, 0, 105], [x + 178, 0]] }];
const i = (x) => [{ p: [[x, -262], [x, 38]] }, { d: [x, -385] }];
export const EN = {
  box: [30, -525, 3085, 600],
  strokes: [
    { p: [[70, -470], [70, 38]] }, s(200),
    { p: [[470, 38], [470, -225, 85], [640, -225, 85], [640, 38]] }, { p: [[640, -90], [640, -225, 85], [810, -225, 85], [810, 38]] },
    ...a(920), ...i(1230), { p: [[1350, -470], [1350, 0, 85], [1450, 0]] },
    { p: [[1850, -430], [1650, -430, 190], [1650, 0, 190], [2050, 0, 190], [2050, -430, 190], [1850, -430]] },
    { p: [[2180, 38], [2180, -225, 90], [2300, -225]] }, ...a(2390),
    { p: [[2715, -470], [2715, 0, 85], [2915, 0, 105], [2915, -225, 105], [2738, -225]] }, ...i(3040),
  ],
};

const unit = (a, b) => { const x = a[0] - b[0], y = a[1] - b[1], l = Math.hypot(x, y); return [x / l, y / l]; };
function trace(P) {
  const out = [P[0].slice(0, 2)], add = (x, y) => { const l = out.at(-1); if (Math.hypot(l[0] - x, l[1] - y) > .5) out.push([x, y]); };
  for (let i = 1; i < P.length; i++) {
    const p = P[i], q = P[i + 1], r = p[2];
    if (!q || !r) { add(p[0], p[1]); continue; }
    const u = unit(P[i - 1], p), v = unit(q, p), g = Math.acos(u[0] * v[0] + u[1] * v[1]), d = r / Math.tan(g / 2);
    const bx = u[0] + v[0], by = u[1] + v[1], h = r / Math.sin(g / 2) / Math.hypot(bx, by), cx = p[0] + bx * h, cy = p[1] + by * h;
    const t0 = Math.atan2(p[1] + u[1] * d - cy, p[0] + u[0] * d - cx); let dt = Math.atan2(p[1] + v[1] * d - cy, p[0] + v[0] * d - cx) - t0;
    dt = Math.atan2(Math.sin(dt), Math.cos(dt));
    const n = Math.ceil(Math.abs(dt) * r / 11) + 2; for (let k = 0; k <= n; k++) add(cx + r * Math.cos(t0 + dt * k / n), cy + r * Math.sin(t0 + dt * k / n));
  }
  return out;
}
export function prepare(N) {
  let at = 0;
  return N.strokes.map((o) => {
    let S = o.p && trace(o.p);
    if (o.c) S = Array.from({ length: 65 }, (_, i) => { const t = -Math.PI / 2 - i / 64 * 2 * Math.PI; return [o.c[0] + o.c[2] * Math.cos(t), o.c[1] + o.c[2] * Math.sin(t)]; });
    const L = [0]; if (S) for (let i = 1; i < S.length; i++) L.push(L[i - 1] + Math.hypot(S[i][0] - S[i - 1][0], S[i][1] - S[i - 1][1]));
    const len = o.d ? 120 : L.at(-1), from = at; at += len * .8 + 40;
    return { S, L, len, from, k: o.k || 1, d: o.d, loop: !!o.c };
  });
}
// يرسم الاسم: w نصف عرض القلم، t نصف سُمكه، phi زاويته، done مقدار ما كُتب (0 إلى 1)
export function ink(R, w, t, phi, done = 1) {
  const c = Math.cos(phi), n = Math.sin(phi), total = Math.max(...R.map((r) => r.from + r.len)), now = done * total;
  let out = '';
  const f = (A) => A.map((p) => `${p[0].toFixed(1)} ${p[1].toFixed(1)}`).join('L');
  const sweep = (S, a, b, loop) => {
    const m1 = a * a * c * c + b * b * n * n, m2 = (a * a - b * b) * c * n, m3 = a * a * n * n + b * b * c * c, X = [], Y = [], N = S.length;
    for (let i = 0; i < N; i++) {
      const p = loop ? S[(i - 1 + N) % N] : S[Math.max(0, i - 1)], q = loop ? S[(i + 1) % N] : S[Math.min(N - 1, i + 1)];
      const dx = q[0] - p[0], dy = q[1] - p[1], l = Math.hypot(dx, dy) || 1, nx = -dy / l, ny = dx / l, mx = m1 * nx + m2 * ny, my = m2 * nx + m3 * ny, k = Math.sqrt(nx * mx + ny * my);
      X.push([S[i][0] + mx / k, S[i][1] + my / k]); Y.push([S[i][0] - mx / k, S[i][1] - my / k]);
    }
    Y.reverse(); out += loop ? `M${f(X)}ZM${f(Y)}Z` : `M${f(X)}L${f(Y)}Z`;
  };
  for (const r of R) {
    const g = Math.min(1, Math.max(0, (now - r.from) / r.len)); if (g <= 0) continue;
    if (r.d) { const e = 36 * g, ux = Math.cos(phi - Math.PI / 2) * e, uy = Math.sin(phi - Math.PI / 2) * e; sweep([[r.d[0] - ux, r.d[1] - uy], [r.d[0] + ux, r.d[1] + uy]], w * .86 * g, t * .3); continue; }
    if (g >= 1) { sweep(r.loop ? r.S.slice(0, -1) : r.S, w * r.k, t * r.k, r.loop); continue; }
    const L = g * r.len; let i = 1; while (r.L[i] < L) i++;
    const h = (L - r.L[i - 1]) / (r.L[i] - r.L[i - 1]), P = r.S[i - 1], Q = r.S[i];
    sweep([...r.S.slice(0, i), [P[0] + (Q[0] - P[0]) * h, P[1] + (Q[1] - P[1]) * h]], w * r.k, t * r.k);
  }
  return out;
}
export const PEN = [58, 31, 72 * Math.PI / 180];
