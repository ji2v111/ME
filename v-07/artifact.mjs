// يحوّل dist/ إلى نسخة Artifact في artifact/ بصفحة واحدة تبدّل اللغة داخلها
// node build.mjs ثم node artifact.mjs
import{readFileSync as r,writeFileSync as w,mkdirSync,copyFileSync}from'fs';
process.chdir(new URL('.',import.meta.url).pathname);mkdirSync('artifact/a',{recursive:true});
const L=['en','ar','fr','zh','ru','es'],used=new Set,rel=s=>s.replace(/(["'(])\/a\/([\w.-]+)/g,(_,q,f)=>{used.add(f);return q+'a/'+f}),cut=(s,a,b)=>{const i=s.indexOf(a);if(i<0)throw new Error('ما لقيت '+a);return s.slice(i+a.length,s.indexOf(b,i+a.length))};
const pages=L.map(l=>{const s=rel(r(`dist/${l=='en'?'':l+'/'}index.html`,'utf8')),css=cut(s,'<style>','</style>'),k=css.indexOf('/*COMMON*/');
 const sc=[...s.matchAll(/<script>([\s\S]*?)<\/script>/g)].map(m=>m[1]).slice(-3);
 let js=sc[2];const ft='fetch(A.font).then(r=>r.arrayBuffer())';if(!js.includes(ft))throw new Error('الخط');js=js.replace(ft,'Promise.resolve(Uint8Array.from(atob(FONT),c=>c.charCodeAt(0)))');const n=js.split('document.addEventListener(').length-1;js=js.replaceAll('document.addEventListener(','onDoc(');if(!n)throw new Error('مستمعات');
 return{l,lang:cut(s,'<html lang="','"'),dir:cut(s,' dir="','"'),title:cut(s,'<title>','</title>'),face:css.slice(0,k),css:css.slice(k),A:sc[0].replace('window.A=',''),lib:sc[1],js,body:s.slice(s.indexOf('</head><body>')+13,s.indexOf('<script>',s.indexOf('</head><body>'))).replace(/href="\/(\w\w\/)?" data-l/g,'href="#top" data-l').trim()}});
const en=pages[0];w('artifact/award.js',en.lib);
// كل لغة في ملف: النص والسكربت، والإنجليزية نصها داخل الصفحة نفسها
for(const p of pages)w(`artifact/lang-${p.l}.js`,`PAGE({l:'${p.l}',lang:'${p.lang}',dir:'${p.dir}',title:${JSON.stringify(p.title)},face:${JSON.stringify(p.face)},body:${p.l=='en'?'null':JSON.stringify(p.body)},run(addEventListener,onDoc,requestAnimationFrame,setTimeout){
const A=${p.A};
${p.js}
return{land,at:()=>last}}});
`);
// كلود لا يقبل ملفات bin، فالخط هنا نص base64 بالتمويه نفسه
const FB=[...used].find(f=>f.endsWith('.bin'));used.delete(FB);w('artifact/font.js',`const FONT='${r('dist/a/'+FB).toString('base64')}';\n`);
const boot=`const LANGS=${JSON.stringify(L)},got={},pg=document.getElementById('pg');let live=null,wait='',enBody=pg.innerHTML;
const need=l=>got[l]?show(got[l]):(wait=l,document.head.append(Object.assign(document.createElement('script'),{src:'lang-'+l+'.js',onerror(){wait='';if(!live&&l!='en')need('en')}})));
function PAGE(p){p.body??=enBody;got[p.l]=p;if(wait==p.l)show(p)}
function show(p){wait='';let at='';
 // نوقف النسخة السابقة: مستمعاتها وحركتها ومؤقتاتها
 if(live){at=live.api.at()||'';live.stop.abort();live.on=false;for(const c of pg.querySelectorAll('canvas'))c.getContext('webgl2')?.getExtension('WEBGL_lose_context')?.loseContext();try{history.replaceState(null,'',at?'#'+at:'#top')}catch(e){}}
 const me=live={on:true,stop:new AbortController},h=document.documentElement;
 h.lang=p.lang;h.dir=p.dir;document.title=p.title;document.getElementById('face').textContent=p.face;pg.innerHTML=p.body;delete h.dataset.ready;h.classList.remove('hold');
 const on=t=>(k,f,o)=>t.addEventListener(k,f,{...(typeof o=='object'?o:{capture:!!o}),signal:me.stop.signal});
 scrollTo({top:0,behavior:'instant'});
 me.api=p.run(on(window),on(document),f=>window.requestAnimationFrame(t=>me.on&&f(t)),(f,ms)=>window.setTimeout(()=>me.on&&f(),ms));
 if(at)for(const ms of[0,120,400,900])window.setTimeout(()=>me.on&&me.api.land(),ms)}
addEventListener('click',e=>{const a=e.target.closest?.('#ll a');if(!a)return;e.preventDefault();e.stopPropagation();const b=document.getElementById('lg');
 try{localStorage.lang=a.dataset.l}catch(x){}
 if(a.getAttribute('aria-current')){b.click();b.focus({preventScroll:true})}else need(a.dataset.l)},true);
need(START)`;
w('artifact/index.html',`<!DOCTYPE html>
<html lang="en" dir="ltr"><head><meta charset="utf-8"><title>${en.title}</title>
<meta name="claude:search" content="Personal portfolio of Ismail Orabi, a data science student in Madinah. A warm room with a wooden shelf holds the projects, and scrolling dives into each one: Smart Shopper, a research paper, a 3D award to turn, documents, Jadwal and Lamsa. Available in English, Arabic, French, Chinese, Russian and Spanish. Also called a personal website, CV site or portfolio.">
<meta name="viewport" content="width=device-width,initial-scale=1"><meta name="theme-color" content="#1d3338">
<style id="face">${en.face}</style><style>#pg{display:contents}.hold #pg{visibility:hidden}
${en.css}</style>
<script>let START='en';try{const l=localStorage.lang;if(/^(ar|fr|zh|ru|es)$/.test(l))START=l}catch(e){}if(START!='en')document.documentElement.classList.add('hold')</script></head><body>
<div id="pg">${en.body}</div>
<script src="font.js"></script>
<script src="award.js"></script>
<script>
${boot}
</script></body></html>
`);
for(const f of used)copyFileSync('dist/a/'+f,'artifact/a/'+f);
console.log('artifact/',used.size,'ملف في a/');
