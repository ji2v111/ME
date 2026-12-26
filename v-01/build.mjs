// THMANYAH_FONT_KEY=... node build.mjs ← يبني hero-ideas.html من هذا المجلد وحده
import{loadFont}from'../fonts/font.mjs';
import{readFileSync as r,writeFileSync as w,readdirSync as d}from'fs';const h='assets';
const b=(f,t='webp')=>`data:image/${t};base64,`+r(f).toString('base64');
const seq=s=>d(`${h}/${s}w`).sort().map(f=>b(`${h}/${s}w/${f}`));
const A={font:loadFont().toString('base64'),f:{l:seq('fl'),p:seq('fp')},b:{l:JSON.parse(r(h+'/fl.json')),p:JSON.parse(r(h+'/fp.json'))},d:JSON.parse(r(h+'/dots.json')),i:{jadwal:b('assets/img/jadwal-results-phone-ar.webp'),smart:b('assets/img/smart-dark-ar.webp'),lamsa:b('assets/img/lamsa-card.webp'),paper:b(h+'/paper.webp')}};
const js=r('src/app.js','utf8');let p=r('src/page.html','utf8').replace('/*ASSETS*/0',()=>JSON.stringify(A)).replace('/*APP*/',()=>js);w('hero-ideas.html',p);console.log((p.length/1e6).toFixed(1)+'MB');
