import { AR, EN, PEN, prepare, ink } from './name.js';
const root = document.documentElement, $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
root.classList.replace('nojs', 'js');
const calm = matchMedia('(prefers-reduced-motion:reduce)').matches, rtl = root.dir === 'rtl';
const clamp = (x) => Math.min(1, Math.max(0, x)), mix = (a, b, t) => a + (b - a) * t, ease = (t) => t * t * (3 - 2 * t);

/* الخط مغلّف داخل ملف واحد (شرط ترخيص خط ثمانية)، يُفك هنا */
async function fonts() {
  const raw = window.__F ? Uint8Array.from(atob(window.__F), (c) => c.charCodeAt(0)) : new Uint8Array(await (await fetch(root.dataset.f)).arrayBuffer());
  let k = 0x5b; for (let i = 0; i < raw.length; i++) { raw[i] ^= k; k = (k * 73 + 41) & 255; }
  const n = new DataView(raw.buffer); let at = 12;
  await Promise.all([400, 700, 900].map((weight, i) => { const len = n.getUint32(i * 4), f = new FontFace('T8', raw.slice(at, at + len), { weight }); at += len; document.fonts.add(f); return f.load(); }));
}

/* تقسيم الجمل إلى كلمات تظهر بالتتابع */
$$('.panel .line, .sheet .line, .intro').forEach((p) => {
  const words = p.textContent.split(' '); p.textContent = '';
  words.forEach((w, i) => { const s = document.createElement('span'); s.className = 'w'; s.style.setProperty('--i', i); s.textContent = w; p.append(s, ' '); });
});
$$('.small, .time .what, .facts > div').forEach((e) => e.classList.add('up'));

/* الاسم: يُكتب ثم يبقى القلم حيًا، زاويته تتبع المؤشر */
const names = [[$('.mark'), AR, 58, 31, 0], [$('.latin'), EN, 50, 27, 500], [$('.mark2'), AR, 58, 31, 0]].filter(([e]) => e).map(([el, N, w, t, wait]) => ({ el, path: $('path', el), R: prepare(N), w, t, wait, start: 0, seen: false, dur: 2100 }));
let turn = 0, aim = 0;
if (!calm) names.forEach((n) => n.path.setAttribute('d', ''));
const look = new IntersectionObserver((es) => es.forEach((e) => { const n = names.find((x) => x.el === e.target); n.seen = e.isIntersecting; if (n.seen && !n.start) n.start = performance.now() + n.wait; wake(); }), { threshold: .1 });
if (!calm) names.forEach((n) => look.observe(n.el));
function write(t) {
  turn += (aim - turn) * .07;
  const phi = PEN[2] + turn + Math.sin(t / 2600) * .07;
  for (const n of names) if (n.seen && !(n.el === names[0].el && fly > .98)) {
    const g = clamp((t - n.start) / n.dur); n.path.setAttribute('d', ink(n.R, n.w, n.t, phi, g < 1 ? 1 - (1 - g) ** 1.7 : 1));
  }
}

/* الاسم ينتقل من الواجهة إلى شريط التنقل */
const mark = $('.mark'), slot = $('.slot'), dock = $('.dock'), home = $('.home span'); let fly = 0;
mark.classList.add('fly'); document.body.append(mark);
const hero = $('.hero'), who = $('.who');
function travel(vh) {
  const a = slot.getBoundingClientRect(), h = dock.getBoundingClientRect(), S = innerWidth <= 480, slotW = S ? 46 : 58, H = S ? 34 : 40, W = H * 1780 / 1650;
  const from = scrollY - Math.max(0, hero.offsetHeight - vh), t = clamp((from - vh * .05) / (vh * .6));
  if (!calm) { const o = clamp((from - vh * .04) / (vh * .24)); who.style.opacity = 1 - o; who.style.transform = `translateY(${o * -40}px)`; } fly = calm ? (t > .5 ? 1 : 0) : ease(t);
  dock.classList.toggle('has', t > .55);
  const bx = rtl ? h.right - 5 - slotW / 2 - W / 2 : h.left + 5 + slotW / 2 - W / 2, by = h.top + (h.height - H) / 2;
  mark.style.width = `${a.width}px`;
  mark.style.transform = `translate(${mix(a.left, bx, fly)}px,${mix(a.top, by, fly)}px) scale(${mix(1, W / a.width, fly)})`;
  mark.style.color = fly > .9 ? '#fff' : '';
}

/* خطوط الخلفية: صدى شكل الاسم */
const field = calm ? null : echo($('.hero canvas'));
function echo(cv) {
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: false }); if (!gl) return null;
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); return o; }, pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 p=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(p,0,1);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, `#version 300 es
precision highp float;uniform sampler2D D;uniform vec2 R,M;uniform vec4 B;uniform float T,Q,K,G,P;out vec4 o;
void main(){vec2 p=vec2(gl_FragCoord.x,R.y-gl_FragCoord.y);float d=texture(D,p/R).r*G;vec2 q=p-M;float r=length(q)/(G*150.);
d+=P*G*46.*exp(-r*r);float gap=G*(25.+K*70.);float v=d/gap-T*.16;float f=abs(fract(v)-.5)*gap;
float w=G*mix(1.15,.45,clamp(d/(G*620.),0.,1.))+G*1.5*pow(.5+.5*sin(d/(G*95.)-T*1.1),6.)*exp(-d/(G*420.));
float a=1.-smoothstep(w-.6,w+.7,f);a*=smoothstep(G*10.,G*26.,d)*mix(.34,.1,clamp(d/(G*700.),0.,1.));
a*=1.-smoothstep(Q-G*90.,Q,d);a*=smoothstep(.45,.85,length(vec2(dFdx(d),dFdy(d))));vec2 b=abs(p-B.xy)-B.zw;float e=length(max(b,0.));a*=smoothstep(0.,G*70.,e+G*8.);a*=1.-K;o=vec4(vec3(.067,.075,.082)*a,a);}`));
  gl.linkProgram(pr); if (!gl.getProgramParameter(pr, gl.LINK_STATUS)) return null;
  gl.useProgram(pr); const U = (n) => gl.getUniformLocation(pr, n), u = Object.fromEntries([...'DRMBTQKGP'].map((n) => [n, U(n)]));
  gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
  let G = 1, M = [-999, -999], P = 0, live = 0, box = [0, 0, 0, 0], key = '';
  function size() {
    const h = cv.parentElement.getBoundingClientRect(), W = h.width, H = h.height, a = slot.getBoundingClientRect(), i = $('.who').getBoundingClientRect();
    const now = [W, H, a.left, a.top - h.top].map(Math.round).join(); if (now === key) return; key = now;
    G = Math.min(devicePixelRatio || 1, W > 1000 ? 1.5 : 2); cv.width = W * G; cv.height = H * G; gl.viewport(0, 0, cv.width, cv.height);
    const s = 440 / Math.max(W, H), w = Math.round(W * s), g = Math.round(H * s), c = new OffscreenCanvas(w, g).getContext('2d', { willReadFrequently: true });
    c.setTransform(s * a.width / 1780, 0, 0, s * a.width / 1780, (a.left - h.left) * s, (a.top - h.top) * s + 575 * s * a.width / 1780); c.fill(new Path2D(ink(names[0].R, 58, 31, PEN[2])));
    const px = c.getImageData(0, 0, w, g).data, F = new Float32Array(w * g); for (let k = 0; k < F.length; k++) F[k] = px[k * 4 + 3] > 127 ? 0 : 1e9;
    const pass = (n, at) => { const f = new Float32Array(n), v = new Int32Array(n), z = new Float32Array(n + 1); for (let i = 0; i < n; i++) f[i] = F[at(i)]; let k = 0; z[0] = -1e9; z[1] = 1e9;
      for (let q = 1; q < n; q++) { let x; do { const r = v[k]; x = (f[q] + q * q - f[r] - r * r) / (2 * q - 2 * r); } while (x <= z[k] && --k > -1); k++; v[k] = q; z[k] = x; z[k + 1] = 1e9; }
      k = 0; for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; F[at(q)] = (q - v[k]) ** 2 + f[v[k]]; } };
    for (let x = 0; x < w; x++) pass(g, (y) => y * w + x); for (let y = 0; y < g; y++) pass(w, (x) => y * w + x);
    for (let k = 0; k < F.length; k++) F[k] = Math.sqrt(F[k]) / s;
    for (let n = 0; n < 3; n++) { const C = F.slice(); for (let y = 1; y < g - 1; y++) for (let x = 1; x < w - 1; x++) { const k = y * w + x; F[k] = (C[k] * 4 + (C[k - 1] + C[k + 1] + C[k - w] + C[k + w]) * 2 + C[k - w - 1] + C[k - w + 1] + C[k + w - 1] + C[k + w + 1]) / 16; } }
    gl.pixelStorei(gl.UNPACK_ALIGNMENT, 4); gl.texImage2D(gl.TEXTURE_2D, 0, gl.R16F, w, g, 0, gl.RED, gl.FLOAT, F);
    box = [(i.left + i.width / 2 - h.left) * G, (i.top + i.height / 2 - h.top) * G, i.width / 2 * G, i.height / 2 * G];
  }
  return { size, draw(t, vh) {
    if (!names[0].start || scrollY > vh * .95) return; const q = Math.max(0, t - names[0].start - 700);
    M[0] += (mouse[0] * G - M[0]) * .12; M[1] += ((mouse[1] + scrollY) * G - M[1]) * .12; live += ((mouse[2] ? 1 : 0) - live) * .06; P = live;
    gl.uniform2f(u.R, cv.width, cv.height); gl.uniform2f(u.M, ...M); gl.uniform4f(u.B, ...box); gl.uniform1f(u.T, t / 1000 % 4000); gl.uniform1f(u.Q, (q * .62 + 1) * G); gl.uniform1f(u.K, clamp(scrollY / (vh * .8))); gl.uniform1f(u.G, G); gl.uniform1f(u.P, P);
    gl.clear(gl.COLOR_BUFFER_BIT); gl.drawArrays(gl.TRIANGLES, 0, 3);
  } };
}

/* كل ما يتبع التمرير */
const mouse = [-999, -999, 0], panels = $$('.panel'), draws = $$('.head, .time li, .skills dl > div'), foot = $('footer'), links = $$('.dock a'), pill = $('.dock > i'), tip = $('.tip'), T = [0, 0];
let cur, busy = 0, last = 0, over = null;
const soft = (el, k, to, r = .14) => { const v = el[k] ?? to, n = calm || Math.abs(to - v) < .0015 ? to : v + (to - v) * r; if (n !== to) busy = 1; if (n !== el[k] || el[k] === undefined) { el[k] = n; el.style.setProperty(`--${k}`, n.toFixed(4)); } };
function frame(t) {
  last = 0; busy = 0; const vh = innerHeight; if (open) return;
  const top = panels.map((p) => p.getBoundingClientRect().top);
  panels.forEach((p, i) => {
    if (top[i] > vh * 1.3 || (top[i + 1] ?? 1) < -vh) { p.e ??= 0; return; }
    const e = clamp(1 - top[i] / vh); soft(p, 'e', e, .3); soft(p, 'f', ease(clamp((e - .4) / .58)), .1); soft(p, 'k', i + 1 < top.length ? clamp(1 - top[i + 1] / vh) : 0, .3);
    if (over === p) { soft(p, 'mx', mouse[0] / innerWidth * 2 - 1, .08); soft(p, 'my', mouse[1] / vh * 2 - 1, .08); } else if (p.mx) { soft(p, 'mx', 0, .08); soft(p, 'my', 0, .08); }
  });
  draws.forEach((d) => { const y = d.getBoundingClientRect().top; if (y < vh * 1.4 && y > -vh) soft(d, 'g', ease(clamp((vh * .96 - y) / (vh * .55))), .12); else if (d.g === undefined) soft(d, 'g', y < 0 ? 1 : 0); });
  travel(vh);
  if (!calm) { write(t); field?.draw(t, vh); if (names.some((n) => n.seen && (n !== names[0] || fly < .98))) busy = 1; }
  if (over && mouse[2]) { T[0] += (mouse[0] - T[0]) * .2; T[1] += (mouse[1] - T[1]) * .2; tip.style.transform = `translate(${T[0]}px,${T[1]}px) translate(-50%,-50%)`; if (Math.hypot(T[0] - mouse[0], T[1] - mouse[1]) > .5) busy = 1; }
  let on = links[0]; for (const l of links) { const s = $(l.hash); if (s && s !== foot && s.getBoundingClientRect().top < vh * .5) on = l; }
  if (scrollY + vh > root.scrollHeight - vh * .45) on = links.at(-1);
  if (on !== cur) { cur?.classList.remove('on'); cur?.removeAttribute('aria-current'); cur = on; cur.classList.add('on'); cur.setAttribute('aria-current', 'true'); place(); }
  if (busy) wake();
}
function wake() { last ||= requestAnimationFrame(frame); }
function place() { if (!cur) return; const h = cur === links[0]; pill.style.setProperty('--v', h ? 0 : 1); if (!h) { pill.style.setProperty('--x', `${cur.offsetLeft}px`); pill.style.setProperty('--w', `${cur.offsetWidth}px`); } }
$('.home').addEventListener('transitionend', () => { place(); wake(); });
new ResizeObserver(() => { place(); wake(); }).observe(dock);
function size() { panels.forEach((p) => p.style.setProperty('--stick', `${Math.min(0, innerHeight - p.offsetHeight)}px`)); foot.classList.toggle('under', foot.offsetHeight <= innerHeight + 61); field?.size(); place(); wake(); }
addEventListener('scroll', wake, { passive: true }); addEventListener('resize', size);
addEventListener('pointermove', (e) => {
  if (e.pointerType !== 'mouse') { return; }
  mouse[0] = e.clientX; mouse[1] = e.clientY; mouse[2] = 1; aim = (e.clientX / innerWidth - .5) * -1.15;
  const p = e.target.closest?.('.panel'); if (p && !over) { T[0] = e.clientX; T[1] = e.clientY; }
  over = p; const s = p && !e.target.closest('a'); tip.classList.toggle('on', !!s);
  if (s) { const c = getComputedStyle(p); tip.style.setProperty('--tb', c.getPropertyValue('--fg')); tip.style.setProperty('--tf', c.getPropertyValue('--bg')); }
  wake();
}, { passive: true });
document.addEventListener('pointerleave', () => { mouse[2] = 0; over = null; tip.classList.remove('on'); aim = 0; });
if (matchMedia('(hover:none)').matches) addEventListener('scroll', () => { aim = Math.sin(scrollY / 260) * .5; }, { passive: true });

/* الظهور عند الوصول، وعدّ الأرقام */
function count(c) { $$('b', c).forEach((b) => { const v = parseFloat(b.dataset.v ||= b.textContent), t0 = performance.now(); if (calm) return; (function go(t) { const g = clamp((t - t0) / 1700); b.textContent = `${(v * (g < .5 ? 4 * g ** 3 : 1 - (-2 * g + 2) ** 3 / 2)).toFixed(2)}%`; if (g < 1) requestAnimationFrame(go); })(t0); }); }
const enter = (es, io) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); $$('.chart', e.target).forEach(count); } });
const seen = new IntersectionObserver(enter, { threshold: .4 }), rise = new IntersectionObserver(enter, { threshold: .15 });
fonts().catch((e) => console.error(e)).finally(() => {
  root.classList.add('ready'); size();
  requestAnimationFrame(() => { panels.forEach((e) => seen.observe(e)); $$('.page .up').forEach((e) => rise.observe(e)); $$('.intro .w').forEach((w) => w.style.setProperty('--i', 16 + +w.style.getPropertyValue('--i'))); setTimeout(() => $$('.intro .w').forEach((w) => w.classList.add('on')), 60); });
});

/* التنقل: التواصل تحت الستار، فنصل إليه من آخر الصفحة */
document.addEventListener('click', (e) => { const a = e.target.closest('a[href="#contact"]'); if (a) { e.preventDefault(); scrollTo({ top: root.scrollHeight }); } });

/* فتح المشروع: كل شاشة تنتقل من مكانها في اللوحة إلى مكانها في صفحته */
let open = null;
const sheetOf = (id) => id && $(`#s-${id}`), panelOf = (s) => s && $(`.panel[data-id="${s.id.slice(2)}"]`);
const named = (el, on) => { if (!el) return; const set = (x, n) => { if (x) x.style.viewTransitionName = on ? n : ''; }; set($('.m', el), 'title'); set($('.chart', el), 'chart'); $$('[data-s]', el).forEach((x) => set(x, `shot${x.dataset.s}`)); };
function show(id) {
  const s = sheetOf(id), was = open; if (s === was || (!s && !was)) return;
  const act = async () => {
    was?.close(); was?.classList.remove('in'); open = s || null; tip.classList.remove('on');
    if (s) {
      const im = $$('img[data-src]', s); im.forEach((i) => { i.src = i.dataset.src; i.removeAttribute('data-src'); });
      s.showModal(); s.scrollTop = 0; $$('.chart', s).forEach((c) => c.classList.add('in')); $$('.facts > div', s).forEach((f) => { f.classList.remove('in'); inside(s).observe(f); });
      await Promise.race([Promise.allSettled(im.map((i) => i.decode())), new Promise((r) => setTimeout(r, 350))]);
    }
    root.style.overflow = s ? 'hidden' : ''; if (!s) wake();
  };
  const ready = () => { s?.classList.add('in'); };
  if (!document.startViewTransition || calm) { act().then(ready); return; }
  const next = was && s; root.dataset.vt = next ? 'next' : 'morph'; root.style.setProperty('--vt', getComputedStyle(s || was).getPropertyValue('--bg'));
  const from = was || panelOf(s), to = s || panelOf(was); if (!next) { named(from, 1); if (s) s.classList.add('in'); }
  const v = document.startViewTransition(async () => { if (!next) named(from, 0); await act(); if (!next) { named(to, 1); ready(); } });
  v.ready.catch(() => {}).then(ready); v.finished.finally(() => { named(from, 0); named(to, 0); delete root.dataset.vt; });
}
const inside = (s) => s.io ||= new IntersectionObserver(enter, { root: s, threshold: .15 });
const route = () => show((location.hash.match(/^#\/(\w+)$/) || [])[1]);
let pushed = 0;
// داخل بعض العارضات لا يُسمح بتغيير العنوان، فتُفتح الصفحة مباشرة
const go = (id) => { try { history.pushState(null, '', `#/${id}`); pushed++; } catch { /* */ } show(id); };
const back = () => { if (pushed) { const n = pushed; pushed = 0; history.go(-n); } else { try { history.replaceState(null, '', location.pathname + location.search); } catch { /* */ } show(); } };
document.addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]'), p = e.target.closest('.panel');
  if (o) { e.preventDefault(); go(o.dataset.open); } else if (e.target.closest('[data-close]')) back();
  else if (p && !e.target.closest('a')) go(p.dataset.id);
});
$$('.sheet').forEach((s) => s.addEventListener('cancel', (e) => { e.preventDefault(); back(); }));
addEventListener('popstate', route);
size(); route();
