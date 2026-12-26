// THMANYAH_FONT_KEY=... node build.mjs  ->  dist/
// النصوص بلغتين في مكان واحد: ⟦عربي¦English⟧
import{loadFont}from'../fonts/font.mjs';import{readFileSync as r,writeFileSync as w,readdirSync as ls,mkdirSync,rmSync,copyFileSync,existsSync}from'fs';import{createHash}from'crypto';
process.chdir(new URL('.',import.meta.url).pathname);const S=f=>r('src/'+f,'utf8'),cv=S('cv.html').replace(/^[\s\S]*?<body>|<\/body>[\s\S]*$/g,'');
rmSync('dist',{recursive:true,force:true});mkdirSync('dist/a',{recursive:true});mkdirSync('dist/ar');
const url=(n,b)=>{const h=createHash('sha1').update(b).digest('hex').slice(0,8),f=n.replace(/\.(\w+)$/,`.${h}.$1`);w('dist/a/'+f,b);return'/a/'+f};
function page(L){const say=s=>s.replace(/⟦([^¦⟧]*)¦([^⟧]*)⟧/g,L=='en'?'$2':'$1'),pick=(d,f)=>L=='en'&&existsSync(`assets/${d}-en/${f}`)?`assets/${d}-en/${f}`:`assets/${d}/${f}`,g=(d,f)=>url(f,r(pick(d,f)));
 const A={font:url('t.bin',loadFont()),i:{},r:{l:{},p:{}},s:{l:JSON.parse(r('assets/room/l.json')),p:JSON.parse(r('assets/room/p.json'))},o:JSON.parse(r('assets/plaque.json'))};
 for(const f of ls('assets/img'))A.i[f.replace('.webp','')]=g('img',f);for(const f of ls('assets/room'))if(f.endsWith('.webp')){const[m,k]=f.replace('.webp','').split('-');A.r[m][k]=g('room',f)}
 if(L=='en')w('dist/404.html',S('404.html').replace('/*POSTER*/',A.r.l.poster));
 const js=say(S('app.js')).replace('/*CV*/',()=>cv.trim());return say(S('page.html')).replace('/*CSS*/',()=>S('style.css').replace('/*STIX*/',url('stix.woff2',r('assets/stix.woff2')))).replace('<!--SCRIPTS-->',()=>`<script>window.A=${JSON.stringify(A)}</script><script>${S('trophy.min.js').replace(/<\/script/g,'<\\/script')}</script><script>${S('room.js')}\n${js}</script>`)}
w('dist/index.html',page('en'));w('dist/ar/index.html',page('ar'));w('dist/_redirects','/en / 301\n/en/* / 301\n');for(const f of ls('assets/root'))copyFileSync('assets/root/'+f,'dist/'+f);
w('dist/_headers','/a/*\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n');
w('dist/robots.txt','User-agent: *\nAllow: /\n');
const n=ls('dist',{recursive:true,withFileTypes:true}).filter(f=>f.isFile());console.log(n.length,'files',(n.reduce((s,f)=>s+r(f.parentPath+'/'+f.name).length,0)/1e6).toFixed(2)+'MB');
