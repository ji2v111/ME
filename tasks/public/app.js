{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- language ---------- */
const T={
 en:{brand:'Tasks',search:'Search your tasks',newTask:'New task',fromClaude:'From Claude',due:'Due',cancel:'Cancel',add:'Add',qaPh:'What do you need to do?',qaHint:'I add it at the bottom, and Claude ranks it later.',undo:'Undo',
  v:{today:'Today',all:'Priorities',projects:'Projects',upcoming:'Upcoming',done:'Done'},pri:{1:'Urgent',2:'Important',3:'Normal'},
  morning:'Good morning',afternoon:'Good afternoon',evening:'Good evening',name:'Ismail',
  late:'Overdue',today:'Today',week:'This week',doneWeek:'Done this week',focus:'Most important now',doneBtn:'Done',details:'Details',
  nothingLeft:'Nothing left',nothingLeftSub:'Enjoy your day. Anything new shows up here.',nowH:'On your plate now',tasksN:n=>n===1?'1 task':n+' tasks',noneToday:'Nothing due today',noneTodaySub:'And nothing is overdue.',
  nextDays:'Coming days',thisWeek:'This week',free:'Free',freeSub:'No due dates in the next 7 days.',
  allH:'Priorities',allSub:'Most important first. Drag a task to move it, and the new order saves right away.',allDone:'All done',allDoneSub:'Not a single task left.',
  projH:'Projects',projSub:'Every task with steps, and how far along it is.',nextStep:'Next: ',allSteps:'All steps done',noProj:'No projects',noProjSub:'Tasks with steps show up here.',finished:'Finished',
  upH:'Upcoming',upSub:'Every task with a date, grouped by day.',noDate:n=>' '+n+' have no date.',lateG:'Overdue',noUp:'No dates',noUpSub:'Tasks with a date show up here.',nothingDay:'Nothing that day',
  doneH:'Done',doneSub:'What you finished, and progress in each area.',thisWeekS:'This week',allDoneS:'All done',leftS:'Left for you',ofAll:'of everything',doneList:'Finished',notYet:'Not yet',notYetSub:'Tick a task and it shows up here.',dropped:'No longer needed',noGroup:'Other',
  searchH:'Search results',results:n=>n+' results',noRes:'Nothing found',noResSub:'Try another word.',
  stepsH:'Steps',addStep:'Add a step',partOf:'Part of: ',note:'Note',group:'Area',priority:'Priority',up:'Move up',down:'Move down',drop:'No longer needed',restore:'Back to the list',del:'Delete',sure:'Sure? Click again',
  byYou:'Added by you',byClaude:'Added by Claude',finishedOn:d=>' · done '+d,of:(a,b)=>a+' of '+b,
  markDone:'Mark done',markOpen:'Mark not done',nice:t=>'Nice, done: '+t,saveFail:'Could not save, try again',addedStep:'Step added',added:'Added, Claude will rank it',moved:'Order saved',allStepsDone:'Every step is done, well done!',
  removed:'Removed from the list',back:'Back on the list',deleted:'Deleted',delFail:'Could not delete',lastSync:d=>'Synced '+d,loadSlow:'Loading is slow. If it stays like this, reload the page.',signedOut:'Your sign-in ended. Reload the page to sign in again.',loadFail:'Could not load your tasks right now.',
  rel:{yesterday:'Was due yesterday',late:n=>n+' days overdue',today:'Today',tomorrow:'Tomorrow',inN:n=>'In '+n+' days'},lang:'العربية',next:'Next',nothingDayToast:'Nothing that day'},
 ar:{brand:'مهامي',search:'دوّر في مهامك',newTask:'مهمة جديدة',fromClaude:'من Claude',due:'الموعد',cancel:'إلغاء',add:'أضفها',qaPh:'وش تبي تسوي؟',qaHint:'أضيفها تحت، و Claude يرتبها بعدين.',undo:'تراجع',
  v:{today:'اليوم',all:'الأولويات',projects:'المشاريع',upcoming:'المواعيد',done:'المنجز'},pri:{1:'عاجلة',2:'مهمة',3:'عادية'},
  morning:'صباح الخير',afternoon:'مساء الخير',evening:'مساء النور',name:'إسماعيل',
  late:'متأخرة',today:'اليوم',week:'هالأسبوع',doneWeek:'خلصتها هالأسبوع',focus:'أهم شي الحين',doneBtn:'خلصتها',details:'التفاصيل',
  nothingLeft:'ما فيه شي باقي',nothingLeftSub:'استمتع بيومك، وأي جديد بيوصلك هنا.',nowH:'اللي عليك الحين',tasksN:n=>n===1?'مهمة وحدة':n+' مهام',noneToday:'ما عليك شي اليوم',noneTodaySub:'ولا فيه شي متأخر.',
  nextDays:'الأيام الجاية',thisWeek:'الأسبوع هذا',free:'فاضي',freeSub:'ما فيه مواعيد خلال أسبوع.',
  allH:'الأولويات',allSub:'من الأهم للأقل. اسحب أي مهمة وحطها في مكانها، وينحفظ الترتيب على طول.',allDone:'خلّصت كل شي',allDoneSub:'ما بقى ولا مهمة.',
  projH:'المشاريع',projSub:'كل مهمة لها خطوات، وين وصلت فيها.',nextStep:'الجاية: ',allSteps:'كل الخطوات خلصت',noProj:'ما فيه مشاريع',noProjSub:'المهام اللي لها خطوات تطلع هنا.',finished:'خلص',
  upH:'المواعيد',upSub:'كل مهمة لها موعد، مرتبة بالأيام.',noDate:n=>' و'+n+' بدون موعد.',lateG:'متأخرة',noUp:'ما فيه مواعيد',noUpSub:'أي مهمة لها موعد تطلع هنا.',nothingDay:'ما فيه شي هاليوم',
  doneH:'المنجز',doneSub:'اللي خلصته، ووين وصلت في كل مجال.',thisWeekS:'هالأسبوع',allDoneS:'كل المنجز',leftS:'باقي عليك',ofAll:'من كل شي',doneList:'خلصتها',notYet:'لسا',notYetSub:'أول ما تعلّم مهمة تطلع هنا.',dropped:'ما عادت لازمة',noGroup:'غيرها',
  searchH:'نتائج البحث',results:n=>n+' نتيجة',noRes:'ما لقيت شي',noResSub:'جرّب كلمة ثانية.',
  stepsH:'الخطوات',addStep:'أضف خطوة',partOf:'جزء من: ',note:'ملاحظة',group:'التصنيف',priority:'الأهمية',up:'ارفعها',down:'نزّلها',drop:'ما عادت لازمة',restore:'رجّعها للقائمة',del:'احذفها',sure:'متأكد؟ اضغط مرة ثانية',
  byYou:'أضفتها أنت',byClaude:'أضافها Claude',finishedOn:d=>' · خلصت '+d,of:(a,b)=>a+' من '+b,
  markDone:'علّمها منجزة',markOpen:'رجّعها مو منجزة',nice:t=>'أحسنت، خلصت: '+t,saveFail:'ما انحفظت، جرّب مرة ثانية',addedStep:'انضافت الخطوة',added:'انضافت، و Claude يرتبها',moved:'انحفظ الترتيب',allStepsDone:'كل الخطوات خلصت، عاش!',
  removed:'شلتها من القائمة',back:'رجعت للقائمة',deleted:'انحذفت',delFail:'ما انحذفت',lastSync:d=>'آخر تحديث '+d,loadSlow:'القائمة تتأخر شوي. لو طوّلت، حدّث الصفحة.',signedOut:'انتهى تسجيل دخولك. حدّث الصفحة وسجّل من جديد.',loadFail:'ما قدرت أجيب مهامك الحين.',
  rel:{yesterday:'كانت أمس',late:n=>'متأخرة '+(n===2?'يومين':n+(n<=10?' أيام':' يوم')),today:'اليوم',tomorrow:'بكرة',inN:n=>'بعد '+(n===2?'يومين':n+(n<=10?' أيام':' يوم'))},lang:'English',next:'الجاية',nothingDayToast:'ما فيه شي هاليوم'}
};
let lang='en';try{lang=localStorage.getItem('lang')||'en'}catch(e){}
let t=T[lang];
let fDay,fShort,fWk,fHij,fTime;
function setLang(l){lang=l==='ar'?'ar':'en';t=T[lang];try{localStorage.setItem('lang',lang)}catch(e){}
 const L=lang==='ar'?'ar-SA-u-ca-gregory-nu-latn':'en-GB';
 fDay=new Intl.DateTimeFormat(L,{weekday:'long',day:'numeric',month:'long'});
 fShort=new Intl.DateTimeFormat(L,{day:'numeric',month:'short'});
 fWk=new Intl.DateTimeFormat(L,{weekday:'short'});
 fTime=new Intl.DateTimeFormat(L,{hour:'numeric',minute:'2-digit'});
 try{fHij=new Intl.DateTimeFormat((lang==='ar'?'ar-SA':'en')+'-u-ca-islamic-umalqura-nu-latn',{day:'numeric',month:'long',year:'numeric'})}catch(e){fHij=null}
 document.documentElement.lang=lang;document.documentElement.dir=lang==='ar'?'rtl':'ltr';
 document.title=lang==='ar'?'مهامي · إسماعيل':'Tasks · Ismail';
 document.querySelectorAll('[data-t]').forEach(e=>{e.textContent=t[e.dataset.t]});
 document.querySelectorAll('[data-tp]').forEach(e=>{e.placeholder=t[e.dataset.tp]});
 $('#langBtn').textContent=t.lang;$('#langBtnM').textContent=t.lang;$('#undo').textContent=t.undo}
setLang(lang);
const tx=(o,k)=>lang==='en'?(o[k+'_en']||o[k]||''):(o[k]||o[k+'_en']||'');

/* ---------- dates ---------- */
const day0=d=>new Date(d.getFullYear(),d.getMonth(),d.getDate());
const today=()=>day0(new Date());
const iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const pd=s=>{const m=/^(\d{4})-(\d\d)-(\d\d)$/.exec(s||'');return m?new Date(+m[1],m[2]-1,+m[3]):null};
const dTo=s=>{const d=pd(s);return d?Math.round((d-today())/864e5):null};
function rel(s){const n=dTo(s);if(n===null)return null;
 if(n<0)return{t:n===-1?t.rel.yesterday:t.rel.late(-n),c:'late'};
 if(n===0)return{t:t.rel.today,c:'today'};if(n===1)return{t:t.rel.tomorrow,c:'soon'};
 if(n<=3)return{t:t.rel.inN(n),c:'soon'};return{t:fShort.format(pd(s)),c:''}}

/* ---------- icons ---------- */
const I={
 today:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>',
 all:'<svg viewBox="0 0 24 24"><path d="M5 21V4M5 4h11l-2 4 2 4H5"/></svg>',
 proj:'<svg viewBox="0 0 24 24"><path d="M12 3l9 5-9 5-9-5 9-5zM3 13l9 5 9-5"/></svg>',
 cal:'<svg viewBox="0 0 24 24"><rect x="3" y="5" width="18" height="16" rx="4"/><path d="M8 3v4M16 3v4M3 10h18"/></svg>',
 done:'<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M8 12.5l3 3 5-6"/></svg>',
 chev:'<svg viewBox="0 0 16 16"><path d="M4 6l4 4 4-4"/></svg>',
 x:'<svg viewBox="0 0 20 20"><path d="M5 5l10 10M15 5L5 15"/></svg>',
 up:'<svg width="16" height="16" viewBox="0 0 20 20"><path d="M10 15V5M5 10l5-5 5 5"/></svg>',
 dn:'<svg width="16" height="16" viewBox="0 0 20 20"><path d="M10 5v10M5 10l5 5 5-5"/></svg>',
 steps:'<svg viewBox="0 0 16 16"><path d="M3 4h10M3 8h10M3 12h6"/></svg>',
 grip:'<svg viewBox="0 0 10 16"><circle cx="2.5" cy="3" r="1.5"/><circle cx="7.5" cy="3" r="1.5"/><circle cx="2.5" cy="8" r="1.5"/><circle cx="7.5" cy="8" r="1.5"/><circle cx="2.5" cy="13" r="1.5"/><circle cx="7.5" cy="13" r="1.5"/></svg>'
};
const VIEWS=[['today',I.today],['all',I.all],['projects',I.proj],['upcoming',I.cal],['done',I.done]];

/* ---------- state ---------- */
let items=[],meta={},byId=new Map(),kidsOf=new Map(),loaded=false,online=true;
let view='today',search='',sel=null,qaPri=2,lastUndo=null,toastTm,openSet;
try{openSet=new Set(JSON.parse(localStorage.getItem('open3')||'[]'))}catch(e){openSet=new Set()}
const saveOpen=()=>{try{localStorage.setItem('open3',JSON.stringify([...openSet]))}catch(e){}};

function index(){byId=new Map(items.map(x=>[x.id,x]));kidsOf=new Map();
 for(const x of items)if(x.parent&&byId.has(x.parent)&&x.state!=='dropped'){if(!kidsOf.has(x.parent))kidsOf.set(x.parent,[]);kidsOf.get(x.parent).push(x)}
 for(const a of kidsOf.values())a.sort((p,q)=>(p.order??0)-(q.order??0))}
const kids=id=>kidsOf.get(id)||[];
const isTop=x=>!x.parent||!byId.has(x.parent);
const live=x=>x.state!=='dropped'&&(isTop(x)||byId.get(x.parent).state!=='dropped');
const pri=x=>x.pri||((x.rank||99)<=2?1:(x.rank||99)<=5?2:3);
const next=x=>kids(x.id).find(k=>!k.done);
const byRank=(a,b)=>(a.rank??999)-(b.rank??999);
const openTops=()=>items.filter(x=>isTop(x)&&live(x)&&!x.done).sort(byRank);
const actionable=()=>{const out=[];for(const x of openTops()){const k=kids(x.id);if(k.length)k.forEach(y=>!y.done&&out.push(y));else out.push(x)}return out};
const parentOf=x=>x.parent&&byId.get(x.parent);

/* ---------- api ---------- */
async function api(method,path,body){
 const r=await fetch('/api/'+path,{method,headers:body?{'content-type':'application/json'}:{},body:body?JSON.stringify(body):undefined,credentials:'same-origin',cache:'no-store',redirect:'manual'});
 if(r.type==='opaqueredirect'||r.status===0||r.status===401){online=false;$('#status').textContent=t.signedOut;throw new Error('401')}
 if(!r.ok)throw new Error(r.status);return r.json()}
let pendingWrites=0,loadTm;
async function load(first){
 if(pendingWrites)return;
 try{const d=await api('GET','tasks');if(pendingWrites)return;
  items=d.tasks||[];meta=d.meta||{};loaded=true;clearTimeout(loadTm);if(online)$('#status').textContent='';
  const last=[meta.updatedAt,...items.map(x=>x.updatedAt)].filter(Boolean).sort().pop();
  if(last){const dd=new Date(last.endsWith('Z')?last:last+'Z');if(!isNaN(dd))$('#sync').textContent=t.lastSync(fShort.format(dd)+' '+fTime.format(dd))}
  if(!drag)first?render(true):later()}
 catch(e){if(e.message!=='401'){loaded=true;if(!items.length)$('#status').textContent=t.loadFail;render(false)}}}
function patchLocal(id,patch){const x=byId.get(id);if(x)Object.assign(x,patch)}
async function write(id,patch){patchLocal(id,patch);pendingWrites++;
 try{await api('PATCH','tasks/'+id,{patch})}catch(e){toast(t.saveFail);throw e}finally{pendingWrites--}}

/* ---------- small renderers ---------- */
const ttl=x=>tx(x,'title'),nte=x=>tx(x,'note'),grp=x=>tx(x,'group'),flg=x=>tx(x,'flag');
const ck=(x)=>`<button class="ck" data-ck="${esc(x.id)}" aria-pressed="${!!x.done}" aria-label="${x.done?t.markOpen:t.markDone}: ${esc(ttl(x))}"><svg viewBox="0 0 30 30"><circle cx="15" cy="15" r="12.5"/><path d="M9.5 15.5l3.8 3.8 7.2-8"/></svg></button>`;
function ring(p,s=44,w=4,label=true){const r=(s-w)/2,c=2*Math.PI*r;return `<span class="ringv" style="width:${s}px;height:${s}px"><svg width="${s}" height="${s}" viewBox="0 0 ${s} ${s}"><circle class="rb" cx="${s/2}" cy="${s/2}" r="${r}" stroke-width="${w}"/><circle class="rf" cx="${s/2}" cy="${s/2}" r="${r}" stroke-width="${w}" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${(c*(1-p)).toFixed(1)}"/></svg>${label?`<b>${Math.round(p*100)}%</b>`:''}</span>`}
function chips(x,o={}){let h='';const par=o.par&&parentOf(x);
 if(par)h+=`<span class="chip par">${esc(ttl(par))}</span>`;
 const r=!x.done&&rel(x.due);if(r)h+=`<span class="chip ${r.c}">${esc(r.t)}</span>`;
 if(!x.done&&flg(x))h+=`<span class="chip flag">${esc(flg(x))}</span>`;
 const k=kids(x.id);if(k.length&&!o.noSteps)h+=`<span class="chip">${I.steps}${t.of(k.filter(y=>y.done).length,k.length)}</span>`;
 if(o.group&&grp(x))h+=`<span class="chip">${esc(grp(x))}</span>`;
 if(o.when&&x.doneAt){const d=new Date(x.doneAt);if(!isNaN(d))h+=`<span class="when">${esc(t.finishedOn(fShort.format(d)).replace(' · ',''))}</span>`}
 return h?`<span class="meta">${h}</span>`:''}
const grip=`<span class="grip" data-grip aria-hidden="true">${I.grip}</span>`;
function row(x,i=0,o={}){return `<div class="task p${pri(isTop(x)?x:parentOf(x))}${x.done?' done':''}${o.sort?' drag':''}" data-id="${esc(x.id)}" ${o.sort?`data-sid="${esc(x.id)}"`:''} style="--i:${i}">${o.sort?grip:''}${ck(x)}<button class="tmain" data-open="${esc(x.id)}"><span class="tt">${esc(ttl(x))}</span>${chips(x,o)}</button>${o.rank?`<span class="rank num">${o.rank}</span>`:''}</div>`}
function stepRow(k,cur,sort){return `<div class="step${k.done?' done':''}${cur?' cur':''}${sort?' drag':''}" data-id="${esc(k.id)}" ${sort?`data-sid="${esc(k.id)}"`:''}>${sort?grip:''}${ck(k)}<button class="tmain" data-open="${esc(k.id)}"><span class="tt">${esc(ttl(k))}</span>${chips(k,{noSteps:1})}</button></div>`}
function pcard(x,i,rank){const k=kids(x.id),dn=k.filter(y=>y.done).length,nx=next(x),open=openSet.has(x.id)||(rank===1&&!openSet.has('!'+x.id));
 return `<div class="pcard drag${open?' open':''}" data-id="${esc(x.id)}" data-sid="${esc(x.id)}" style="--i:${i}"><div class="task p${pri(x)}">${grip}${ck(x)}<button class="tmain" data-open="${esc(x.id)}"><span class="tt">${esc(ttl(x))}</span>${chips(x,{noSteps:1,group:1})}</button>${ring(k.length?dn/k.length:0,40,4,false)}<button class="exp" data-exp="${esc(x.id)}" aria-expanded="${open}" aria-label="${t.stepsH}">${I.chev}</button><span class="rank num">${rank}</span></div><div class="kw"><div><div class="steps" data-sort="steps:${esc(x.id)}">${k.map(y=>stepRow(y,y===nx,1)).join('')}</div></div></div></div>`}
const empty=(a,b)=>`<div class="empty"><b>${esc(a)}</b>${esc(b)}</div>`;

/* ---------- views ---------- */
function vToday(){const h=new Date().getHours(),g=h<12?t.morning:h<18?t.afternoon:t.evening;
 const act=actionable(),tops=openTops();
 const late=act.filter(x=>x.due&&dTo(x.due)<0),tod=act.filter(x=>x.due&&dTo(x.due)===0),soon=act.filter(x=>{const n=x.due&&dTo(x.due);return n>0&&n<=7}).sort((a,b)=>a.due.localeCompare(b.due));
 const wk=items.filter(x=>x.done&&x.doneAt&&(Date.now()-new Date(x.doneAt))<7*864e5).length;
 const f=tops[0];let focus='';
 if(f){const nx=next(f),k=kids(f.id),p=k.length?k.filter(y=>y.done).length/k.length:0,tg=nx||f,r=rel(tg.due);
  focus=`<section class="focus"><div><small>${t.focus}</small><h2>${esc(ttl(tg))}</h2><div class="from">${nx?esc(ttl(f))+' · ':''}${r?esc(r.t):esc(t.pri[pri(f)])}</div><div class="acts"><button class="btn pri" data-ck="${esc(tg.id)}" type="button">${t.doneBtn}</button><button class="btn" data-open="${esc(tg.id)}" type="button">${t.details}</button></div></div>${k.length?ring(p,88,7):''}</section>`}
 const now=[...late.sort((a,b)=>a.due.localeCompare(b.due)),...tod];
 const hij=fHij?' · '+fHij.format(new Date()):'';const note=tx(meta,'note');
 return `<div class="hello"><div><h1>${g}, ${t.name}</h1><div class="d">${esc(fDay.format(new Date())+hij)}</div></div></div>
 <div class="stats"><div class="stat late"><b class="num">${late.length}</b><span>${t.late}</span></div><div class="stat today"><b class="num">${tod.length}</b><span>${t.today}</span></div><div class="stat"><b class="num">${soon.length}</b><span>${t.week}</span></div><div class="stat ok"><b class="num">${wk}</b><span>${t.doneWeek}</span></div></div>
 ${focus||empty(t.nothingLeft,t.nothingLeftSub)}
 ${note?`<section class="cnote" style="margin-top:12px"><b>${t.fromClaude}</b><p>${esc(note)}</p></section>`:''}
 <div class="sec"><h3>${t.nowH}</h3><span>${now.length?t.tasksN(now.length):''}</span></div>
 <div class="list">${now.length?now.map((x,i)=>row(x,i,{par:1})).join(''):empty(t.noneToday,t.noneTodaySub)}</div>
 <div class="sec"><h3>${t.nextDays}</h3><span>${t.thisWeek}</span></div>
 <div class="list">${soon.length?soon.map((x,i)=>row(x,i,{par:1})).join(''):empty(t.free,t.freeSub)}</div>`}
function vAll(){const tops=openTops();
 return `<div class="hello"><div><h1>${t.allH}</h1><div class="d">${t.allSub}</div></div></div>
 <div class="list" data-sort="tops">${tops.length?tops.map((x,i)=>kids(x.id).length?pcard(x,i,i+1):row(x,i,{rank:i+1,group:1,sort:1})).join(''):empty(t.allDone,t.allDoneSub)}</div>`}
function vProjects(){const ps=items.filter(x=>isTop(x)&&live(x)&&kids(x.id).length).sort((a,b)=>(a.done-b.done)||byRank(a,b));
 return `<div class="hello"><div><h1>${t.projH}</h1><div class="d">${t.projSub}</div></div></div>
 <div class="grid">${ps.length?ps.map((x,i)=>{const k=kids(x.id),dn=k.filter(y=>y.done).length,nx=next(x),r=!x.done&&rel(x.due);
  return `<button class="proj" data-open="${esc(x.id)}" style="--i:${i}"><div class="top">${ring(dn/k.length,60,6)}<div><h3>${esc(ttl(x))}</h3><span class="meta">${grp(x)?`<span class="chip">${esc(grp(x))}</span>`:''}${r?`<span class="chip ${r.c}">${esc(r.t)}</span>`:''}${x.done?`<span class="chip">${t.finished}</span>`:''}</span></div></div><div class="bar"><i style="width:${Math.round(dn/k.length*100)}%"></i></div><div class="nx">${nx?t.nextStep+'<b>'+esc(ttl(nx))+'</b>':t.allSteps}</div></button>`}).join(''):empty(t.noProj,t.noProjSub)}</div>`}
function vUpcoming(){const act=actionable().filter(x=>x.due);const map=new Map();
 for(const x of act){const k=dTo(x.due)<0?'late':x.due;if(!map.has(k))map.set(k,[]);map.get(k).push(x)}
 const keys=[...map.keys()].sort((a,b)=>a==='late'?-1:b==='late'?1:a.localeCompare(b));
 const t0=today();let strip='';for(let i=0;i<14;i++){const d=new Date(t0);d.setDate(d.getDate()+i);const k=iso(d),n=(map.get(k)||[]).length;
  strip+=`<button class="day${i===0?' t':''}" data-jump="${k}" type="button"><small>${esc(fWk.format(d))}</small><b>${d.getDate()}</b><span class="dots">${'<i></i>'.repeat(Math.min(n,4))}</span></button>`}
 const noDate=actionable().filter(x=>!x.due).length;
 return `<div class="hello"><div><h1>${t.upH}</h1><div class="d">${t.upSub}${noDate?esc(t.noDate(noDate)):''}</div></div></div>
 <div class="strip">${strip}</div>
 ${keys.length?keys.map(k=>{const Ls=map.get(k);let lab;if(k==='late')lab=`<div class="dlabel late"><b>${t.lateG}</b>${esc(t.tasksN(Ls.length))}</div>`;else{const d=pd(k),r=rel(k);lab=`<div class="dlabel"><b class="num">${d.getDate()}</b>${esc(fWk.format(d))}${r&&r.c?' · '+esc(r.t):''}</div>`}
  return `<div class="dgroup" id="d-${k}">${lab}<div class="list">${Ls.map((x,i)=>row(x,i,{par:1})).join('')}</div></div>`}).join(''):empty(t.noUp,t.noUpSub)}`}
function vDone(){const dn=items.filter(x=>x.done&&live(x)).sort((a,b)=>String(b.doneAt||'').localeCompare(String(a.doneAt||'')));
 const wk=dn.filter(x=>x.doneAt&&(Date.now()-new Date(x.doneAt))<7*864e5).length;
 const leaves=items.filter(x=>live(x)&&!kids(x.id).length);
 const g=new Map();for(const x of leaves){const top=isTop(x)?x:parentOf(x);const name=grp(top)||t.noGroup;if(!g.has(name))g.set(name,[0,0]);const v=g.get(name);v[1]++;if(x.done)v[0]++}
 const dropped=items.filter(x=>isTop(x)&&x.state==='dropped');
 return `<div class="hello"><div><h1>${t.doneH}</h1><div class="d">${t.doneSub}</div></div></div>
 <div class="stats"><div class="stat ok"><b class="num">${wk}</b><span>${t.thisWeekS}</span></div><div class="stat"><b class="num">${dn.length}</b><span>${t.allDoneS}</span></div><div class="stat today"><b class="num">${actionable().length}</b><span>${t.leftS}</span></div><div class="stat"><b class="num">${leaves.length?Math.round(leaves.filter(x=>x.done).length/leaves.length*100):0}%</b><span>${t.ofAll}</span></div></div>
 <div class="bars">${[...g.entries()].sort((a,b)=>b[1][1]-a[1][1]).map(([n,[d,a]])=>`<div class="brow"><span>${esc(n)}</span><div class="bar"><i style="width:${Math.round(d/a*100)}%"></i></div><span class="num">${d}/${a}</span></div>`).join('')}</div>
 <div class="sec"><h3>${t.doneList}</h3><span>${dn.length}</span></div>
 <div class="list">${dn.length?dn.slice(0,60).map((x,i)=>row(x,Math.min(i,10),{par:1,when:1,noSteps:1})).join(''):empty(t.notYet,t.notYetSub)}</div>
 ${dropped.length?`<div class="sec"><h3>${t.dropped}</h3><span>${dropped.length}</span></div><div class="list">${dropped.map((x,i)=>`<div class="task p3" style="--i:${i};opacity:.7"><button class="tmain" data-open="${esc(x.id)}"><span class="tt">${esc(ttl(x))}</span>${nte(x)?`<span class="meta"><span class="chip par">${esc(nte(x))}</span></span>`:''}</button></div>`).join('')}</div>`:''}`}
function vSearch(){const q=search.trim().toLowerCase();const r=items.filter(x=>live(x)&&[x.title,x.title_en,x.note,x.note_en].join(' ').toLowerCase().includes(q)).sort((a,b)=>(a.done-b.done)||byRank(isTop(a)?a:parentOf(a),isTop(b)?b:parentOf(b)));
 return `<div class="hello"><div><h1>${t.searchH}</h1><div class="d">${esc(t.results(r.length))}</div></div></div><div class="list">${r.length?r.map((x,i)=>row(x,i,{par:1})).join(''):empty(t.noRes,t.noResSub)}</div>`}

function nav(){const act=actionable(),late=act.filter(x=>x.due&&dTo(x.due)<=0).length;
 const cnt={today:late,all:openTops().length,projects:items.filter(x=>isTop(x)&&live(x)&&!x.done&&kids(x.id).length).length,upcoming:act.filter(x=>x.due).length,done:0};
 const h=VIEWS.map(([k,ic])=>`<button class="nav${view===k&&!search?' on':''}" data-view="${k}" type="button" aria-current="${view===k&&!search?'page':'false'}">${ic}<span>${t.v[k]}</span>${cnt[k]?`<span class="cnt${k==='today'?' hot':''}">${cnt[k]}</span>`:''}</button>`).join('');
 $('#navSide').innerHTML=h;$('#tabs').innerHTML=h}

function render(anim){index();nav();
 if(!loaded){$('#view').innerHTML='<div class="skel"></div><div class="skel" style="margin-top:8px"></div><div class="skel" style="margin-top:8px"></div>';return}
 const html=search.trim()?vSearch():({today:vToday,all:vAll,projects:vProjects,upcoming:vUpcoming,done:vDone}[view]||vToday)();
 const v=$('#view');v.innerHTML=html;
 if(anim&&!RM){v.style.animation='none';void v.offsetWidth;v.style.animation=''}else if(!anim)v.querySelectorAll('.task,.pcard,.proj').forEach(e=>e.style.animation='none');
 const note=tx(meta,'note');const c=$('#cnoteSide');c.hidden=!note;if(note)c.querySelector('p').textContent=note;
 if(sel)renderSheet(false)}
let hold=0,prT;
function later(){const w=hold-Date.now();clearTimeout(prT);if(w>0)prT=setTimeout(()=>render(false),w);else render(false)}

/* ---------- toggling ---------- */
async function toggle(id,el){const x=byId.get(id);if(!x)return;const v=!x.done;
 if(el){if(el.classList.contains('ck')){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');el.setAttribute('aria-pressed',String(v));const r=el.closest('.task,.step');if(r)r.classList.toggle('done',v)}if(v)burst(el);hold=Date.now()+650}
 const par=parentOf(x),allNow=v&&par&&kids(par.id).every(y=>y.id===id||y.done);
 const p=write(id,{done:v,doneAt:v?new Date().toISOString():null});later();
 try{await p;if(v){if(allNow)setTimeout(confetti,150);toast(t.nice(ttl(x)),()=>write(id,{done:false,doneAt:null}).then(()=>render(false)))}}catch(e){load()}}

/* ---------- effects ---------- */
const COLS=['#2f6bff','#e5484d','#f59e0b','#16a34a','#8e8f96'];
function burst(el){if(RM)return;const r=el.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2,fx=$('#fx');
 for(let i=0;i<14;i++){const s=document.createElement('i');s.style.left=cx+'px';s.style.top=cy+'px';s.style.background=COLS[i%5];s.style.borderRadius=i%2?'50%':'2px';fx.appendChild(s);
  const a=Math.PI*2*i/14+Math.random()*.4,d=26+Math.random()*30;
  s.animate([{transform:'translate(-50%,-50%) scale(1)',opacity:1},{transform:`translate(calc(-50% + ${Math.cos(a)*d}px),calc(-50% + ${Math.sin(a)*d}px)) scale(.3)`,opacity:0}],{duration:620,easing:'cubic-bezier(.2,.8,.2,1)'}).onfinish=()=>s.remove()}}
function confetti(){if(RM)return;const fx=$('#fx'),W=innerWidth;
 for(let i=0;i<70;i++){const s=document.createElement('i');s.style.left=(W/2+(Math.random()-.5)*W*.5)+'px';s.style.top='-12px';s.style.background=COLS[i%5];s.style.width=(6+Math.random()*6)+'px';s.style.height=(8+Math.random()*8)+'px';fx.appendChild(s);
  const dx=(Math.random()-.5)*240,dur=1400+Math.random()*1200;
  s.animate([{transform:'translateY(0) rotate(0)',opacity:1},{transform:`translate(${dx}px,${innerHeight*.9}px) rotate(${Math.random()*720}deg)`,opacity:.2}],{duration:dur,easing:'cubic-bezier(.25,.6,.35,1)',delay:Math.random()*250}).onfinish=()=>s.remove()}
 toast(t.allStepsDone)}
function toast(m,undo){clearTimeout(toastTm);$('#toastT').textContent=m;lastUndo=undo||null;$('#undo').hidden=!undo;$('#toast').classList.add('show');toastTm=setTimeout(()=>$('#toast').classList.remove('show'),4500)}

/* ---------- drag to reorder ---------- */
let drag=null;
function flipFrom(container,before){if(RM)return;container.querySelectorAll(':scope > [data-sid]').forEach(e=>{const b=before.get(e.dataset.sid);if(!b||e.classList.contains('dragging'))return;const a=e.getBoundingClientRect(),dy=b.top-a.top;if(Math.abs(dy)<1)return;e.animate([{transform:`translateY(${dy}px)`},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'})})}
function rects(container){const m=new Map();container.querySelectorAll(':scope > [data-sid]').forEach(e=>m.set(e.dataset.sid,e.getBoundingClientRect()));return m}
document.addEventListener('pointerdown',e=>{
 if(e.button!==0)return;
 const it=e.target.closest('[data-sid]');if(!it)return;const container=it.parentElement;if(!container||!container.dataset.sort)return;
 const onGrip=!!e.target.closest('[data-grip]');
 if(e.pointerType!=='mouse'&&!onGrip)return;
 if(!onGrip&&e.target.closest('.ck,.exp,input,textarea,select'))return;
 drag={it,container,x0:e.clientX,y0:e.clientY,id:e.pointerId,on:false,grip:onGrip};
 if(onGrip)e.preventDefault()});
document.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
 const dx=e.clientX-drag.x0,dy=e.clientY-drag.y0;
 if(!drag.on){if(Math.hypot(dx,dy)<6)return;startDrag()}
 e.preventDefault();
 const d=drag;d.it.style.top=(e.clientY-d.offY)+'px';d.it.style.left=d.left+'px';
 const sibs=[...d.container.querySelectorAll(':scope > [data-sid]:not(.dragging)')];
 let before=null;for(const s of sibs){const r=s.getBoundingClientRect();if(e.clientY<r.top+r.height/2){before=s;break}}
 let cur=d.ph.nextElementSibling;if(cur===d.it)cur=cur.nextElementSibling;
 if(before!==cur){const b4=rects(d.container);if(before)d.container.insertBefore(d.ph,before);else d.container.appendChild(d.ph);flipFrom(d.container,b4)}
 const m=60;if(e.clientY<m)scrollBy(0,-12);else if(e.clientY>innerHeight-m)scrollBy(0,12)},{passive:false});
function startDrag(){const d=drag,r=d.it.getBoundingClientRect();d.on=true;d.offY=drag.y0-r.top;d.left=r.left;
 d.ph=document.createElement('div');d.ph.className='ph';d.ph.style.height=r.height+'px';d.container.insertBefore(d.ph,d.it);
 d.it.style.width=r.width+'px';d.it.style.top=r.top+'px';d.it.style.left=r.left+'px';d.it.classList.add('dragging');document.body.classList.add('sorting');
 try{d.it.setPointerCapture(d.id)}catch(e){}}
async function endDrag(cancel){const d=drag;drag=null;if(!d||!d.on)return;
 document.body.classList.remove('sorting');
 const phR=d.ph.getBoundingClientRect(),r=d.it.getBoundingClientRect();
 d.container.insertBefore(d.it,d.ph);d.ph.remove();d.it.classList.remove('dragging');d.it.style.width=d.it.style.top=d.it.style.left='';
 if(!RM)d.it.animate([{transform:`translate(${r.left-phR.left}px,${r.top-phR.top}px) scale(1.02)`},{transform:'none'}],{duration:220,easing:'cubic-bezier(.2,.8,.2,1)'});
 swallowClick=true;setTimeout(()=>swallowClick=false,50);
 if(cancel){render(false);return}
 const ids=[...d.container.querySelectorAll(':scope > [data-sid]')].map(e=>e.dataset.sid);
 const kind=d.container.dataset.sort,field=kind==='tops'?'rank':'order';
 const old=kind==='tops'?openTops().map(x=>x.id):kids(kind.slice(6)).map(x=>x.id);
 if(ids.join()===old.join())return;
 ids.forEach((id,i)=>patchLocal(id,{[field]:i+1}));
 hold=Date.now()+300;pendingWrites++;
 try{await api('POST','reorder',{ids,field});toast(t.moved)}catch(e){toast(t.saveFail)}finally{pendingWrites--;later()}}
let swallowClick=false;
document.addEventListener('pointerup',e=>{if(drag&&e.pointerId===drag.id){if(drag.on)endDrag(false);else drag=null}});
document.addEventListener('pointercancel',e=>{if(drag&&e.pointerId===drag.id){if(drag.on)endDrag(true);else drag=null}});
document.addEventListener('click',e=>{if(swallowClick){e.stopPropagation();e.preventDefault();swallowClick=false}},true);

/* ---------- sheet ---------- */
let dirty={},deb={};
function openSheet(id){sel=id;dirty={};$('#scrim').hidden=false;const s=$('#sheet');s.hidden=false;s.style.animation='none';void s.offsetWidth;s.style.animation='';renderSheet(true);setTimeout(()=>$('#sTitle')?.focus({preventScroll:true}),60)}
function closeSheet(){for(const k in deb){clearTimeout(deb[k].t);deb[k].f()}deb={};sel=null;$('#sheet').hidden=true;$('#scrim').hidden=true}
function renderSheet(full){const x=byId.get(sel),s=$('#sheet');if(!x){closeSheet();return}
 const k=kids(x.id),top=isTop(x),par=parentOf(x),tops=openTops(),ix=tops.findIndex(y=>y.id===x.id),P=pri(top?x:par),dropped=x.state==='dropped';
 if(full){s.innerHTML=`<div class="shead"><span class="chip" id="sPri"></span><span class="sp"></span><button class="iconbtn" data-close type="button" aria-label="Close">${I.x}</button></div>
  ${par?`<button class="plink" data-open="${esc(par.id)}" type="button">${t.partOf}${esc(ttl(par))}</button>`:''}
  <div class="stitle"><span id="sCk"></span><textarea id="sTitle" rows="1" maxlength="200" aria-label="Title"></textarea></div>
  <textarea class="snote" id="sNote" rows="2" maxlength="1000" placeholder="${t.note}" aria-label="${t.note}"></textarea>
  <div class="fields"><label class="field">${t.due}<input id="sDue" type="date"></label>
  ${top?`<div class="field"><span>${t.priority}</span><div class="seg" id="sSeg" role="radiogroup" aria-label="${t.priority}">${[1,2,3].map(p=>`<button type="button" role="radio" data-p="${p}" aria-checked="false">${t.pri[p]}</button>`).join('')}</div></div>
  <label class="field">${t.group}<input id="sGroup" maxlength="40" list="groups"></label><datalist id="groups"></datalist>`:''}</div>
  <div class="ssteps"><h4><span>${t.stepsH}</span><span id="sCount"></span></h4><div id="sSteps" data-sort="steps:${esc(x.id)}"></div>
  <form class="addstep" id="sAdd" autocomplete="off"><input id="sAddT" maxlength="160" placeholder="${t.addStep}" aria-label="${t.addStep}"><button class="btn" type="submit">${t.add}</button></form></div>
  <div class="sacts" id="sActs"></div><div class="sfoot" id="sFoot"></div>`;
  if($('#groups'))$('#groups').innerHTML=[...new Set(items.map(y=>grp(y)).filter(Boolean))].map(g=>`<option value="${esc(g)}">`).join('')}
 const setv=(id,v)=>{const e=$('#'+id);if(e&&!dirty[id]&&document.activeElement!==e&&e.value!==v)e.value=v};
 setv('sTitle',ttl(x));setv('sNote',nte(x));setv('sDue',x.due||'');setv('sGroup',grp(x));
 $('#sCk').innerHTML=ck(x);
 $('#sPri').textContent=dropped?t.dropped:x.done?t.finished:t.pri[P];
 $('#sSeg')?.querySelectorAll('button').forEach(b=>b.setAttribute('aria-checked',String(+b.dataset.p===pri(x))));
 const nx=next(x);if(!drag)$('#sSteps').innerHTML=k.map(y=>stepRow(y,y===nx,1)).join('');$('#sCount').textContent=k.length?t.of(k.filter(y=>y.done).length,k.length):'';
 $('#sAdd').hidden=!top;
 let a='';if(top&&!x.done&&!dropped&&ix>=0){a+=`<button class="btn" data-move="-1" type="button" ${ix===0?'disabled':''}>${I.up} ${t.up}</button><button class="btn" data-move="1" type="button" ${ix===tops.length-1?'disabled':''}>${I.dn} ${t.down}</button>`}
 if(top)a+=dropped?`<button class="btn" data-drop="0" type="button">${t.restore}</button>`:`<button class="btn" data-drop="1" type="button">${t.drop}</button>`;
 if(x.by==='you')a+=`<button class="btn danger" data-del type="button">${t.del}</button>`;
 $('#sActs').innerHTML=a;
 $('#sFoot').textContent=(x.by==='you'?t.byYou:t.byClaude)+(x.doneAt&&x.done?t.finishedOn(fShort.format(new Date(x.doneAt))):'')}
const fieldKey=k=>lang==='en'?k+'_en':k;
function fieldSave(id,key,fn){const e=$('#'+id);dirty[id]=1;clearTimeout(deb[id]?.t);const tid=sel;
 const f=()=>{delete deb[id];const v=fn?fn(e.value):e.value;write(tid,{[fieldKey(key)]:v}).then(()=>{delete dirty[id];later()}).catch(()=>{delete dirty[id]})};
 deb[id]={f,t:setTimeout(f,650)}}

/* ---------- quick add ---------- */
function openQA(){$('#qa').hidden=false;$('#qaP').innerHTML=[1,2,3].map(p=>`<button type="button" role="radio" data-p="${p}" aria-checked="${p===qaPri}">${t.pri[p]}</button>`).join('');setTimeout(()=>$('#qaT').focus(),40)}
function closeQA(){$('#qa').hidden=true}
async function addTask(title,due,p,parent){const sib=parent?kids(parent):items.filter(x=>isTop(x)&&live(x));
 const data=parent?{title,title_en:title,parent,order:Math.max(0,...sib.map(y=>y.order||0))+1,done:false}
  :{title,title_en:title,rank:Math.max(0,...sib.map(y=>y.rank||0))+1,pri:p,done:false,due:due||''};
 pendingWrites++;try{await api('POST','tasks',{data});toast(parent?t.addedStep:t.added)}catch(e){toast(t.saveFail)}finally{pendingWrites--}load()}

/* ---------- moving with buttons ---------- */
async function move(id,dir){const tops=openTops(),i=tops.findIndex(y=>y.id===id),j=i+dir;if(i<0||j<0||j>=tops.length)return;
 const ids=tops.map(y=>y.id);[ids[i],ids[j]]=[ids[j],ids[i]];ids.forEach((y,k)=>patchLocal(y,{rank:k+1}));render(false);
 pendingWrites++;try{await api('POST','reorder',{ids,field:'rank'});toast(t.moved)}catch(e){toast(t.saveFail)}finally{pendingWrites--}}

/* ---------- view switching ---------- */
function setView(v,push=true){if(!VIEWS.some(x=>x[0]===v))v='today';
 const go=()=>{view=v;search='';$('#q').value='';render(true);scrollTo({top:0,behavior:RM?'auto':'smooth'})};
 if(push&&location.hash!=='#'+v)history.replaceState(null,'','#'+v);
 if(document.startViewTransition&&!RM)document.startViewTransition(go);else go()}

/* ---------- events ---------- */
document.addEventListener('click',e=>{
 const c=e.target.closest('[data-ck]');if(c){e.preventDefault();toggle(c.dataset.ck,c);return}
 const x=e.target.closest('[data-exp]');if(x){const id=x.dataset.exp,card=x.closest('.pcard'),o=card.classList.toggle('open');x.setAttribute('aria-expanded',o);if(o){openSet.add(id);openSet.delete('!'+id)}else{openSet.delete(id);openSet.add('!'+id)}saveOpen();return}
 const o=e.target.closest('[data-open]');if(o){openSheet(o.dataset.open);return}
 const v=e.target.closest('[data-view]');if(v){setView(v.dataset.view);return}
 if(e.target.closest('[data-add]')){openQA();return}
 if(e.target.closest('#langBtn,#langBtnM')){setLang(lang==='en'?'ar':'en');if(sel)renderSheet(true);render(false);return}
 if(e.target.closest('[data-close]')){if(!$('#qa').hidden)closeQA();else closeSheet();return}
 const j=e.target.closest('[data-jump]');if(j){const g=document.getElementById('d-'+j.dataset.jump);if(g)g.scrollIntoView({behavior:RM?'auto':'smooth',block:'start'});else toast(t.nothingDayToast);return}
 const m=e.target.closest('[data-move]');if(m){move(sel,+m.dataset.move);return}
 const d=e.target.closest('[data-drop]');if(d){const v2=d.dataset.drop==='1';write(sel,{state:v2?'dropped':'open'}).then(()=>{toast(v2?t.removed:t.back);if(v2)closeSheet();render(false)});return}
 const del=e.target.closest('[data-del]');if(del){if(del.dataset.sure){const id=sel;closeSheet();pendingWrites++;api('DELETE','tasks/'+id).then(()=>toast(t.deleted)).catch(()=>toast(t.delFail)).finally(()=>{pendingWrites--;load()})}else{del.dataset.sure='1';del.textContent=t.sure}return}
 const sg=e.target.closest('#sSeg [data-p]');if(sg){const p=+sg.dataset.p;write(sel,{pri:p}).then(()=>later());$('#sSeg').querySelectorAll('button').forEach(b=>b.setAttribute('aria-checked',String(b===sg)));return}
 const qp=e.target.closest('#qaP [data-p]');if(qp){qaPri=+qp.dataset.p;$('#qaP').querySelectorAll('button').forEach(b=>b.setAttribute('aria-checked',String(b===qp)));return}
});
$('#scrim').onclick=closeSheet;
$('#qa').addEventListener('click',e=>{if(e.target.id==='qa')closeQA()});
$('#undo').onclick=()=>{const u=lastUndo;lastUndo=null;$('#toast').classList.remove('show');u&&u()};
document.addEventListener('input',e=>{const id=e.target.id;
 if(id==='sTitle'){if(e.target.value.trim())fieldSave('sTitle','title',v=>v.trim())}
 else if(id==='sNote')fieldSave('sNote','note');
 else if(id==='sGroup')fieldSave('sGroup','group',v=>v.trim());
 else if(id==='q'){search=e.target.value;render(false)}});
document.addEventListener('change',e=>{if(e.target.id==='sDue'){dirty.sDue=1;write(sel,{due:e.target.value||''}).then(()=>{delete dirty.sDue;later()})}});
document.addEventListener('submit',e=>{e.preventDefault();
 if(e.target.id==='sAdd'){const v=$('#sAddT').value.trim();if(v){addTask(v,'',0,sel);$('#sAddT').value=''}}
 if(e.target.id==='qaF'){const v=$('#qaT').value.trim();if(!v)return;addTask(v,$('#qaD').value,qaPri,'');$('#qaT').value='';$('#qaD').value='';closeQA()}});
document.addEventListener('keydown',e=>{const tag=(e.target.tagName||'').toLowerCase(),typing=tag==='input'||tag==='textarea';
 if(e.key==='Escape'){if(drag&&drag.on){endDrag(true);return}if(!$('#qa').hidden)closeQA();else if(sel)closeSheet();else if(search){search='';$('#q').value='';render(false)}return}
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();focusSearch();return}
 if(typing||e.ctrlKey||e.metaKey||e.altKey)return;
 if(e.key==='n'||e.key==='N'||e.key==='ى'){e.preventDefault();openQA()}else if(e.key==='/'){e.preventDefault();focusSearch()}
 else if(/^[1-5]$/.test(e.key))setView(VIEWS[+e.key-1][0])});
function focusSearch(){if(innerWidth<=900)openMobileSearch();else $('#q').focus()}
function openMobileSearch(){const h=$('.mtop');if(h.querySelector('.search'))return h.querySelector('.search input').focus();h.classList.add('searching');const l=document.createElement('label');l.className='search';l.innerHTML=`<input type="search" placeholder="${esc(t.search)}" aria-label="Search">`;h.insertBefore(l,h.querySelector('.mtools'));const i=l.querySelector('input');i.value=search;i.oninput=()=>{search=i.value;$('#q').value=i.value;render(false)};i.focus()}
$('#mSearch').onclick=openMobileSearch;
addEventListener('hashchange',()=>{const v=location.hash.slice(1);if(v&&v!==view)setView(v,false)});

/* ---------- start, and keep in sync with Claude ---------- */
{const h=location.hash.slice(1);view=VIEWS.some(x=>x[0]===h)?h:'today'}
render(true);
loadTm=setTimeout(()=>{if(!loaded)$('#status').textContent=t.loadSlow},10000);
load(true);
setInterval(()=>{if(document.visibilityState==='visible'&&online&&!sel)load()},15000);
document.addEventListener('visibilitychange',()=>{if(document.visibilityState==='visible'&&online)load()});
addEventListener('focus',()=>{if(online)load()});
}
