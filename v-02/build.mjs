// THMANYAH_FONT_KEY=... node build.mjs  ->  dist/ (للنشر) و preview.html (ملف واحد للمعاينة)
import{loadFont}from'../fonts/font.mjs';import{readFileSync as r,writeFileSync as w,readdirSync as ls,mkdirSync,rmSync}from'fs';import{createHash}from'crypto';
process.chdir(new URL('.',import.meta.url).pathname);const S=f=>r('src/'+f,'utf8'),cv=S('cv.html').replace(/^[\s\S]*?<body>|<\/body>[\s\S]*$/g,'');
rmSync('dist',{recursive:true,force:true});mkdirSync('dist/a',{recursive:true});
const T={webp:'image/webp',woff2:'font/woff2',bin:'application/octet-stream'};
function page(url){const g=(d,f)=>url(f.replace(/\W/g,'-').replace(/-(\w+)$/,'.$1'),r(`assets/${d}/${f}`)),A={font:url('t.bin',loadFont()),i:{},r:{l:{},p:{}},s:{l:JSON.parse(r('assets/room/l.json')),p:JSON.parse(r('assets/room/p.json'))},o:JSON.parse(r('assets/plaque.json'))};
 for(const f of ls('assets/img'))A.i[f.replace('.webp','')]=g('img',f);for(const f of ls('assets/room'))if(f.endsWith('.webp')){const[m,k]=f.replace('.webp','').split('-');A.r[m][k]=g('room',f)}
 const js=S('app.js').replace('/*CV*/',()=>cv.trim());return S('page.html').replace('/*CSS*/',()=>S('style.css').replace('/*STIX*/',url('stix.woff2',r('assets/stix.woff2')))).replace('<!--SCRIPTS-->',()=>`<script>window.A=${JSON.stringify(A)}</script><script>${S('trophy.min.js').replace(/<\/script/g,'<\\/script')}</script><script>${S('room.js')}\n${js}</script>`)}
w('dist/index.html',page((n,b)=>{const h=createHash('sha1').update(b).digest('hex').slice(0,8),f=n.replace(/\.(\w+)$/,`.${h}.$1`);w('dist/a/'+f,b);return'a/'+f}));
w('dist/_headers','/a/*\n  Cache-Control: public, max-age=31536000, immutable\n');
w('preview.html',page((n,b)=>`data:${T[n.split('.').pop()]};base64,`+b.toString('base64')));
const sz=d=>ls(d).reduce((s,f)=>s+r(d+'/'+f).length,0);console.log('dist/a',(sz('dist/a')/1e6).toFixed(2)+'MB','preview',(r('preview.html').length/1e6).toFixed(2)+'MB');
