// THMANYAH_FONT_KEY=... node build.mjs  ->  dist/
// src/stage.js يُحزم أولًا: npx esbuild src/stage.js --bundle --minify --format=iife --outfile=src/stage.min.js (يحتاج three)
// النصوص في src بهذا الشكل ⟦عربي¦English⟧ وبقية اللغات في src/i18n.mjs
import{loadFont}from'../fonts/font.mjs';import{T,tr}from'./src/i18n.mjs';import{readFileSync as r,writeFileSync as w,readdirSync as ls,mkdirSync,copyFileSync,existsSync}from'fs';import{createHash}from'crypto';
process.chdir(new URL('.',import.meta.url).pathname);const S=f=>r('src/'+f,'utf8'),cv=S('cv.html').replace(/^[\s\S]*?<body>|<\/body>[\s\S]*$/g,'');
mkdirSync('dist/a',{recursive:true});
// الترتيب هنا هو ترتيب القائمة، والأولى هي الأساسية
const ALL=[['en','en','English'],['ar','ar','العربية'],['fr','fr','Français'],['zh','zh-Hans','中文'],['ru','ru','Русский'],['es','es','Español']],SITE='https://ismailorabi.pages.dev',path=L=>L=='en'?'/':`/${L}/`,seen=new Set,out=new Set;
const url=(n,b)=>{const h=createHash('sha1').update(b).digest('hex').slice(0,8),f=n.replace(/\.(\w+)$/,`.${h}.$1`);w('dist/a/'+f,b);out.add('a/'+f);return'/a/'+f};
const fonts=JSON.parse(r('assets/fonts/chars.json')),face=(fam,f,wt,more='')=>`@font-face{font-family:${fam};src:url(${url(f,r('assets/fonts/'+f))}) format('woff2');font-weight:${wt};font-display:swap${more}}`;
function page([L,tag]){const say=s=>s.replace(/⟦([^¦⟧]*)¦([^⟧]*)⟧/g,(_,a,e)=>L=='ar'?a:L=='en'||!e?e:tr(e,L,seen)),pick=(d,f)=>L!='ar'&&existsSync(`assets/${d}-en/${f}`)?`assets/${d}-en/${f}`:`assets/${d}/${f}`,g=(d,f)=>url(f,r(pick(d,f)));
 const A={font:url('t.bin',loadFont()),stage:url('stage.js',r('src/stage.min.js')),t:Object.fromEntries(['wall','wood','apple'].map(k=>[k,url(k+'.webp',r(`assets/tex/${k}.webp`))])),i:{},r:{l:{},p:{}},s:{l:JSON.parse(r('assets/room/l.json')),p:JSON.parse(r('assets/room/p.json'))},o:JSON.parse(r('assets/plaque.json'))};
 for(const f of ls('assets/img'))A.i[f.replace('.webp','')]=g('img',f);for(const f of ls('assets/room'))if(f.endsWith('.webp')){const[m,k]=f.replace('.webp','').split('-');A.r[m][k]=g('room',f)}
 if(L=='en')w('dist/404.html',S('404.html').replace('/*POSTER*/',A.r.l.poster));
 const extra=face('Ln','ln-ru.woff2',700,';unicode-range:U+400-4FF')+face('Ln','ln-zh.woff2',700,';unicode-range:U+4E00-9FFF')+(L=='ru'?[400,700,900].map(n=>face('X',`ru-${n}.woff2`,n)).join(''):L=='zh'?face('X','zh.woff2','400 900'):'');
 const fill={L:tag,D:L=='ar'?'rtl':'ltr',P:path(L).slice(1),OG:L=='ar'?'ar':'en',ALT:ALL.map(([l,t])=>`<link rel="alternate" hreflang="${t}" href="${SITE+path(l)}">`).join('')+`<link rel="alternate" hreflang="x-default" href="${SITE}/">`,
  LL:ALL.map(([l,t,n])=>`<li><a href="${path(l)}" data-l="${l}" lang="${t}" hreflang="${t}"${l==L?' aria-current="true"':''}>${n}</a></li>`).join(''),
  GO:L=='en'?`<script>try{var l=localStorage.lang;if(/^(${ALL.slice(1).map(a=>a[0]).join('|')})$/.test(l)&&!/bot|crawl/i.test(navigator.userAgent))location.replace('/'+l+'/'+location.hash)}catch(e){}</script>`:''};
 const js=say(S('screens.js')+S('app.js')).replace('/*CV*/',()=>cv.trim()),html=say(S('page.html')).replace(/<!--(L|D|P|OG|ALT|LL|GO)-->/g,(_,k)=>fill[k]);
 if(fonts[L]){const miss=[...new Set(html+js)].filter(c=>/[\u0400-\u04ff\u2e80-\u9fff\uff00-\uffef]/.test(c)&&!(fonts[L]+'中文Русский').includes(c));if(miss.length)throw new Error(`حروف خارج الخط (${L}): ${miss.join('')} شغّل fonts.py`)}
 return html.replace('/*CSS*/',()=>extra+'/*COMMON*/'+S('style.css').replace('/*STIX*/',url('stix.woff2',r('assets/stix.woff2')))).replace('<!--SCRIPTS-->',()=>`<script>window.A=${JSON.stringify(A)}</script><script>${S('room.js')}\n${js}</script>`)}
for(const l of ALL){mkdirSync('dist'+path(l[0]),{recursive:true});w(`dist${path(l[0])}index.html`,page(l))}
const un=Object.keys(T).filter(k=>!seen.has(k));if(un.length)console.log('ترجمات غير مستعملة:',un);
w('dist/_redirects','/en / 301\n/en/* / 301\n');for(const f of ls('assets/root'))copyFileSync('assets/root/'+f,'dist/'+f);
w('dist/_headers','/a/*\n  Cache-Control: public, max-age=31536000, immutable\n/*\n  X-Content-Type-Options: nosniff\n  Referrer-Policy: strict-origin-when-cross-origin\n  X-Frame-Options: SAMEORIGIN\n');
w('dist/robots.txt','User-agent: *\nAllow: /\n');
console.log(ALL.length,'لغات،',out.size,'ملف في a/،',([...out].reduce((s,f)=>s+r('dist/'+f).length,0)/1e6).toFixed(2)+'MB');
