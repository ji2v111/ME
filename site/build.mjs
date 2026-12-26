import { loadFont } from '../fonts/font.mjs';
import { mkdirSync, rmSync, cpSync, writeFileSync, readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { text, links, sites, order } from './src/content.mjs';
import { AR, EN, prepare, ink, PEN } from './src/name.js';
const ORIGIN = 'https://ismailorabi.pages.dev', J = '\u200D';

const shots = {
  jadwal: [['scr', 'jadwal-results-@', 1400, 1114], ['scr', 'jadwal-home-@', 1500, 938], ['ph', 'jadwal-wishes-phone-@', 620, 1342], ['ph', 'jadwal-results-phone-@', 620, 1342]],
  smart: [['ph', 'smart-login-@', 620, 1342], ['ph', 'smart-search-@', 620, 1342], ['ph', 'smart-dark-@', 620, 1342]],
  lamsa: [['ph', 'lamsa-card', 620, 1342], ['ph', 'lamsa-form', 620, 1342], ['scr', 'lamsa-portal-@', 1500, 938]],
  paper: [],
};
const drawn = (N, cls, w = PEN[0], t = PEN[1]) => `<svg class="${cls}" viewBox="${N.box.join(' ')}" fill="currentColor" aria-hidden="true"><path d="${ink(prepare(N), w, t, PEN[2])}"/></svg>`;
const kash = (s, bar = '<i class="bar"></i>') => { const [a, b] = s.split('|'); return b ? `<span>${a}${J}</span>${bar}<span>${J}${b}</span>` : `<span>${a}</span>${bar}`; };

const page = (t, css, js, font) => {
  const L = t.lang, url = ORIGIN + t.path, P = t.projects;
  const img = (id, i, lazy = true, alt = true) => { const [, f, w, h] = shots[id][i]; const src = `/img/${f.replace('@', L)}.webp`; return `<img ${lazy === 'sheet' ? `data-src="${src}"` : `src="${src}"${lazy ? ' loading="lazy"' : ''}`} width="${w}" height="${h}" alt="${alt ? P[id].alts[i] : ''}">`; };
  const chart = (c) => `<div class="chart"><p>${c.t}</p><div><b>71.79%</b><div class="track"><i style="--v:71.79%"></i></div><span>${c.a}</span></div><div><b>0.36%</b><div class="track"><i style="--v:.36%"></i></div><span>${c.b}</span></div></div>`;
  const fig = (k, id, i, ...more) => `<div class="${k}" data-s="${i}">${[i, ...more].map((j) => img(id, j)).join('')}</div>`;
  const art = {
    jadwal: fig('scr', 'jadwal', 0) + `<div class="ph play" data-s="3">${img('jadwal', 2)}${img('jadwal', 3)}</div>`,
    smart: [0, 1, 2].map((i) => fig('ph', 'smart', i)).join(''),
    lamsa: `<div class="ph play" data-s="1">${img('lamsa', 0)}${img('lamsa', 1)}</div><div class="rings" aria-hidden="true"><i></i><i></i><i></i></div><div class="nfc" aria-hidden="true">لمسة<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M6 8.3a7.4 7.4 0 0 1 0 7.4M9.5 6a11.8 11.8 0 0 1 0 12M13 4a16 16 0 0 1 0 16"/></svg></div>`,
    paper: chart(P.paper.chart || {}),
  };
  const act = (id, sheet) => { const p = P[id]; const ext = p.link ? `<a class="btn${sheet ? '' : ' o'}" href="${p.link}" target="_blank" rel="noopener">${p.code ? t.code : t.visit}</a>` : ''; return `${sheet ? '' : `<a class="btn" href="#/${id}" data-open="${id}" aria-label="${t.more}: ${P[id].name}">${t.more}</a>`}${ext}`; };
  const mark = `<div class="slot">${drawn(AR, 'mark')}</div>`, m = (x) => `<span class="m"><span>${x}</span></span>`;
  const h = (k) => `<h2 class="head" aria-label="${t.heads[k].replace('|', '')}">${kash(t.heads[k])}</h2>`;
  return `<!doctype html>
<html lang="${L}" dir="${t.dir}" class="nojs" data-f="${font}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>${t.title}</title><meta name="description" content="${t.desc}"><meta name="theme-color" content="#ffffff"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${css}"><link rel="preload" href="${font}" as="fetch" crossorigin><script src="${js}" type="module"></script>
<link rel="canonical" href="${url}"><link rel="alternate" hreflang="en" href="${ORIGIN}/"><link rel="alternate" hreflang="ar" href="${ORIGIN}/ar/"><link rel="alternate" hreflang="x-default" href="${ORIGIN}/"><meta property="og:type" content="profile"><meta property="og:title" content="${t.title}"><meta property="og:description" content="${t.desc}"><meta property="og:url" content="${url}"><meta property="og:image" content="${ORIGIN}/og-${L}.png"><meta name="twitter:card" content="summary_large_image"></head>
<body><a class="skip" href="#projects">${t.skip}</a>
<div class="top"><a href="${t.other.href}" lang="${t.other.lang}" hreflang="${t.other.lang}">${t.other.label}</a></div>
<div class="page"><main>
<section class="hero" id="top"><canvas aria-hidden="true"></canvas>${L === 'ar' ? `<h1 aria-label="${t.title}">${mark}</h1><div class="who"><p class="intro">${t.intro}</p></div>` : `<div class="who"><h1 aria-label="${t.title}">${drawn(EN, 'latin', 50, 27)}</h1><p class="intro">${t.intro}</p></div>${mark}`}</section>
<section id="projects">${h('projects')}<div class="stack">${order.map((id) => `<article class="panel p-${id}" data-id="${id}"><div class="fit"><div class="say"><h3>${m(P[id].name)}</h3><p class="line">${P[id].line}</p><p class="stat"><b>${`<bdi>${P[id].stat[0]}</bdi>`}</b> ${P[id].stat[1]}</p><div class="act">${act(id)}</div></div><div class="art">${art[id]}</div></div></article>`).join('')}</div>
<div class="small"><span>${t.smaller[0]}</span><h3><a href="${t.smaller[3]}" target="_blank" rel="noopener"><bdi>${t.smaller[1]}</bdi></a></h3><p>${t.smaller[2]}</p></div>
${sites.map((x) => `<div class="small"><span>${t.sites}</span><h3><a href="https://${x.branch}.ismailorabi.pages.dev">${x[L][0]}</a></h3><p>${x[L][1]}</p></div>`).join('')}</section>
<div class="after">
<section id="experience">${h('experience')}<div class="time"><div class="years" aria-hidden="true"><span>2024</span><span>2025</span><span>2026</span></div><ol>${t.timeline.map((x) => `<li><div class="span" style="--f:${x.from};--t:${x.to};--c:var(--${x.c === 'paper' ? 'paper-c' : x.c})"></div><div class="what"><div><h3>${x.t}</h3><p class="o"><bdi>${x.o}</bdi></p></div><div><time>${x.w}</time><p>${x.d}</p></div></div></li>`).join('')}</ol></div></section>
<section id="skills">${h('skills')}<div class="skills"><dl>${t.skills.map(([a, b]) => `<div><dt>${a}</dt><dd>${b.map((x) => `<bdi${/[\u0600-\u06FF]/.test(x) ? ' dir="rtl"' : ''}>${x}</bdi>`).join(L === 'ar' ? '، ' : ', ')}</dd></div>`).join('')}</dl></div></section>
</div></main></div>
<footer id="contact">${h('contact')}<div class="end"><div class="out"><a href="${links.linkedin}" target="_blank" rel="noopener" style="--c:var(--smart)">LinkedIn<i></i></a><a href="${links.github}" target="_blank" rel="noopener" style="--c:var(--lamsa-bar)">GitHub<i></i></a>${links.email ? `<a href="mailto:${links.email}" style="--c:var(--jadwal-bar)">${t.mail}<i></i></a>` : ''}<p>${t.title}، ${t.bye}</p></div>${drawn(AR, 'mark2')}</div></footer>
<nav class="dock" aria-label="${t.navLabel}"><i></i>${t.nav.map(([i, n], j) => j ? `<a href="#${i}">${n}</a>` : `<a href="#${i}" class="home" aria-label="${n}"><span></span></a>`).join('')}</nav>
<div class="tip" aria-hidden="true">${t.more}</div>
${order.map((id, i) => { const n = order[(i + 1) % order.length], p = P[id]; return `<dialog class="sheet p-${id}" id="s-${id}" aria-labelledby="h-${id}"><div class="bar2"><button class="btn" data-close>${t.close}</button></div><header>${p.when ? `<time>${p.when}</time>` : ''}<h2 id="h-${id}">${m(p.name)}</h2><p class="line">${p.line}</p>${p.link ? `<div class="act">${act(id, true)}</div>` : ''}</header>${shots[id].length ? `<div class="shots s-${id}">${shots[id].map(([k], j) => `<div class="${k}" data-s="${j}">${img(id, j, 'sheet')}</div>`).join('')}</div>` : chart(p.chart)}<div class="facts">${p.body.map(([a, b]) => `<div><h3>${a}</h3><p${/^[A-Z]/.test(b) && L === 'ar' && b.length > 60 ? ' lang="en" dir="ltr" style="text-align:right"' : ''}>${b.replace(/\d+\.\d+%/g, '<bdi dir="ltr">$&</bdi>')}</p></div>`).join('')}</div><button class="next" data-open="${n}"><span>${t.next}</span><b>${P[n].name}</b></button></dialog>`; }).join('\n')}
</body></html>`.replace(`${t.title}، ${t.bye}`, L === 'ar' ? `${t.title}، ${t.bye}` : `${t.title}, ${t.bye}`);
};
const notFound = (t, css, js, font) => `<!doctype html><html lang="${t.lang}" dir="${t.dir}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${t.nf[0]}</title><meta name="robots" content="noindex"><link rel="icon" href="/icon.svg" type="image/svg+xml"><link rel="stylesheet" href="${css}"></head><body class="nf"><h1>${t.nf[0]}</h1><a class="btn" href="${t.path}">${t.nf[1]}</a></body></html>`;

rmSync('dist', { recursive: true, force: true });
mkdirSync('dist/ar', { recursive: true }); mkdirSync('dist/a');
cpSync('static', 'dist', { recursive: true });
const put = (n, ext, data) => { const f = `/a/${n}.${createHash('sha256').update(data).digest('hex').slice(0, 10)}.${ext}`; writeFileSync(`dist${f}`, data); return f; };
// خط ثمانية: الأوزان الثلاثة في ملف واحد مغلّف، دون أي تعديل على الخط نفسه
const pack = loadFont();
const files = [put('s', 'css', readFileSync('src/style.css')), put('m', 'js', readFileSync('src/name.js', 'utf8').replaceAll('export ', '') + readFileSync('src/app.js', 'utf8').replace(/^import .*\n/, '')), put('f', 'bin', pack)];
writeFileSync('dist/index.html', page(text.en, ...files)); writeFileSync('dist/ar/index.html', page(text.ar, ...files));
writeFileSync('dist/404.html', notFound(text.en, ...files)); writeFileSync('dist/ar/404.html', notFound(text.ar, ...files));
writeFileSync('dist/icon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-160 -735 2100 1970"><path fill="#111315" d="M-160-735h2100v1970H-160z"/><path fill="#fff" d="${ink(prepare(AR), 66, 44, PEN[2])}"/></svg>`);
writeFileSync('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${ORIGIN}/sitemap.xml\n`);
writeFileSync('dist/sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"><url><loc>${ORIGIN}/</loc></url><url><loc>${ORIGIN}/ar/</loc></url></urlset>`);
console.log('dist/ جاهز');
