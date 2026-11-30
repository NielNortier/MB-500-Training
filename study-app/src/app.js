/* MB-500 study app. Shared by the claude.ai artifact build and the Power Apps code app build. */
import MAN from './manifest.json';
export function startApp(BACKEND){

const D = [
{id:'D1',n:'Plan the architecture and solution design',w:'10–15%',mid:12.5,o:[
 {n:'Plan for the major components of finance and operations apps',m:['M01'],s:[['Differentiate between the cloud and on-premises versions of finance and operations apps'],['Differentiate AI development tools used to extend finance and operations apps','new']]},
 {n:'Implement application lifecycle management (ALM)',m:['M02'],s:[['Manage environments by using Lifecycle Services tools and components'],['Perform activities that require asset libraries'],['Manage package deployments between environments'],['Manage UDE developer environments in Power Platform admin center'],['Manage environments by using the Implementation Portal']]}]},
{id:'D2',n:'Apply developer tools',w:'10–15%',mid:12.5,o:[
 {n:'Customize finance and operations apps by using Visual Studio',m:['M03'],s:[['Create and manage extension models'],['Manage metadata by using Application Explorer'],['Synchronize and troubleshoot data dictionary changes with the application database','changed'],['Create elements by using element designers'],['Perform debugging activities']]},
 {n:'Manage source code and artifacts by using Azure DevOps and GitHub version control',m:['M04'],s:[['Create, check out, review, and check in code'],['Maintain project artifacts'],['Compare code and resolve version conflicts']]}]},
{id:'D3',n:'Design and develop AOT elements',w:'10–15%',mid:12.5,o:[
 {n:'Create and extend UI elements',m:['M05','M15'],s:[['Create and extend forms'],['Create and extend menus and menu items'],['Create and use label files'],['Create custom controls and style sheets','new'],['Create and extend operational workspaces','new']]},
 {n:'Create and extend the data model',m:['M06'],s:[['Create and extend tables'],['Create and extend views, queries, and maps'],['Create and extend data entities'],['Differentiate between tables, maps, views, queries, and data entities','new']]}]},
{id:'D4',n:'Develop and test code',w:'20–25%',mid:22.5,o:[
 {n:'Develop X++ code',m:['M08'],s:[['Implement common structured programming constructs of X++'],['Create, read, update, and delete (CRUD) data'],['Implement transaction scope, including by using exception handling','new'],['Implement global functions in X++'],['Resolve best practice warnings'],['Assess the extensibility of code and apply design patterns','changed']]},
 {n:'Develop object-oriented code and implement code extensions',m:['M07','M09','M10'],s:[['Create and extend classes'],['Add methods to a class','changed'],['Add attributes or modifiers to a class'],['Implement variable scoping'],['Implement inheritance and abstraction concept'],['Implement attribute classes'],['Implement Chain of Command (CoC)'],['Implement event handler classes and delegates']]},
 {n:'Implement finance and operations app framework functionality',m:['M09','M11'],s:[['Implement the SysOperation framework'],['Implement the SysExtensionSerializer framework'],['Implement query objects and the QueryBuilder class'],['Implement the batch framework','new'],['Implement the workflow framework']]},
 {n:'Perform testing',m:['M12'],s:[['Create unit tests by using the SysTest framework and Task recorder'],['Run unit tests in Test Explorer']]}]},
{id:'D5',n:'Implement reporting',w:'5–10%',mid:7.5,o:[
 {n:'Select reporting tools in finance and operations apps',m:['M13'],s:[['Create and modify report data sources and supporting classes'],['Implement reporting security requirements'],['Differentiate among reporting datastores']]},
 {n:'Design, create, and revise Dynamics 365 reports',m:['M14'],s:[['Determine when to use a specific reporting tool or platform'],['Create, modify, and deploy reports in finance and operations apps by using SSRS'],['Create and modify finance and operations apps reports by using Microsoft Excel']]}]},
{id:'D6',n:'Integrate and manage data solutions',w:'15–20%',mid:17.5,o:[
 {n:'Evaluate data integration patterns and scenarios',m:['M16'],s:[['Contrast data integration patterns'],['Select an appropriate data integration API'],['Differentiate between synchronous and asynchronous patterns']]},
 {n:'Implement data integration concepts and solutions',m:['M17'],s:[['Consume external web services by using RESTful APIs and Simple Object Access Protocol (SOAP)'],['Implement custom services'],['Implement Batch OData API']]},
 {n:'Implement data management',m:['M18'],s:[['Set up a data project, including entity sequencing and recurring data jobs'],['Generate and modify field mapping between source, staging, and target'],['Import and export data using entities between finance and operations apps and other systems'],['Import and export data using composite and aggregate data entities'],['Monitor the status and availability of entities'],['Enable change tracking for entities']]},
 {n:'Integrate with Microsoft Power Platform, Microsoft 365, and Azure',m:['M19'],s:[['Integrate Microsoft Dataverse with finance and operations apps by using dual-write'],['Integrate Microsoft Dataverse with finance and operations apps by using virtual entities'],['Integrate Microsoft Power Platform with finance and operations apps'],['Integrate finance and operations apps with Microsoft Excel by using OData'],['Implement Azure Key Vault']]}]},
{id:'D7',n:'Implement security and optimize performance',w:'10–15%',mid:12.5,o:[
 {n:'Implement security policies and requirements',m:['M20'],s:[['Create privileges and add permissions'],['Create and extend duties and roles'],['Implement security policies'],['Implement Extensible Data Security (XDS) policies']]},
 {n:'Apply fundamental performance optimization techniques',m:['M21'],s:[['Apply caching mechanisms for tables and forms'],['Implement global cache and singleton'],['Create and modify temporary tables for optimization purposes'],['Assess when to use set-based queries or row-based queries'],['Modify queries to optimize performance']]},
 {n:'Optimize performance',m:['M22'],s:[['Create and modify indexes for tables and views'],['Capture traces, and analyze traces by using Trace Parser'],['Optimize performance for data entities, data source queries, and reports'],['Implement Async and Sandbox frameworks']]}]}];
const MODS=[['M01','Architecture and Ecosystem','D1','Includes AI development tools (new)'],['M02','ALM and Environment Management','D1'],['M03','Visual Studio Tooling','D2','Includes the sync troubleshooting drill'],['M04','Source Control and CI/CD','D2','Includes GitHub (new)'],['M05','Forms, Menus and Labels','D3','Add custom controls and style sheets'],['M06','Data Model and Entities','D3'],['M07','Classes and AOT Extensions','D4','Moved from D3 to D4'],['M08','X++ Language Core','D4','Add transaction scope and design patterns'],['M09','Object-Oriented X++ and Query Objects','D4'],['M10','Chain of Command and Events','D4'],['M11','Application Frameworks','D4','Add the batch framework'],['M12','Unit Testing','D4'],['M13','Reporting Architecture and Datastores','D5'],['M14','Report Development','D5','Only SSRS and Excel remain'],['M15','Workspaces','D3','Only operational workspaces remain'],['M16','Integration Patterns','D6'],['M17','Services and APIs','D6'],['M18','Data Management Framework','D6'],['M19','Power Platform, M365 and Azure','D6'],['M20','Security Model and XDS','D7'],['M21','Performance Fundamentals','D7'],['M22','Performance Diagnostics and Tuning','D7']];
const MOCKS=[['D1','Domain 1 · Plan the architecture'],['D2','Domain 2 · Apply developer tools'],['D3','Domain 3 · AOT elements'],['D4','Domain 4 · Develop and test code'],['D5','Domain 5 · Reporting'],['D6','Domain 6 · Integration and data'],['D7','Domain 7 · Security and performance'],['FULL','Full timed mock · all seven domains']];
const LABS=[['C1','Challenge 1 · Data types'],['C2','Challenge 2 · Tables'],['C3','Challenge 3 · Forms and navigation'],['C4','Challenge 4 · Table logic in X++'],['C5','Challenge 5 · Extend the standard'],['L01','L01 · Code and debug simulations']];
const LST=[['todo','To do'],['going','In progress'],['sent','Handed in'],['marked','Marked']];
const ST=['To do','Studying','Confident'];
const DIFF={easy:'Easy',medium:'Medium',hard:'Hard'};
const FIL=[['all','All'],['todo','To do'],['study','Studying'],['conf','Confident'],['flag','Revisit'],['new','New or changed']];
const QF=[['all','All'],['easy','Easy'],['medium','Medium'],['hard','Hard'],['open','Not answered'],['wrong','Got wrong']];

const $=id=>document.getElementById(id);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pct=x=>Math.round(x*100);
const num=v=>typeof v==='number'&&isFinite(v);
const now=()=>new Date().toISOString();
const clone=o=>JSON.parse(JSON.stringify(o));
const short=t=>t.length>60?t.slice(0,57)+'…':t;
const fmt=iso=>{const d=new Date(iso);return isNaN(d)?'':d.toLocaleDateString(undefined,{day:'numeric',month:'short'})+', '+d.toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})};
const mmss=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};

const SK=[];
D.forEach(d=>d.o.forEach((o,oi)=>o.s.forEach((s,si)=>SK.push({id:d.id+'-'+(oi+1)+'-'+(si+1),d:d.id,o:oi,t:s[0],tag:s[1]||''}))));
const BUILT=new Set(Object.keys(MAN.modules));

/* ---------------- state and saving ---------------- */
const blank=()=>({v:2,sk:{},fl:{},rd:{},qa:{},mk:{},lb:{},sv:{},log:[],last:null});
function normal(o){const b=blank();if(o&&typeof o==='object'){for(const k of Object.keys(b)){if(o[k]!==undefined&&o[k]!==null)b[k]=clone(o[k])}}if(!Array.isArray(b.log))b.log=[];return b}
let S=blank(),ready=false;
const store={mode:'pending',dirty:false,writing:false,timer:null,ro:false};
const LKEY='mb500-study-progress';
function setSaved(t){const el=$('saved');if(el)el.textContent=t}
function useLocal(msg){store.mode='local';try{S=normal(JSON.parse(localStorage.getItem(LKEY)||'null'))}catch(e){S=blank()}ready=true;setSaved(msg||'Saved in this browser only');refresh()}
/* The backend is chosen at build time: the artifact's shared store, or a Dataverse row in the code app.
   subscribe(onData(data|null, fresh), onFail(err)); save(obj) resolves or rejects with {code}. */
function initStore(){
 if(!BACKEND){useLocal();return}
 store.mode='remote';
 let got=false;
 const to=setTimeout(()=>{if(!got)setSaved('Can’t reach saved progress yet')},15000);
 BACKEND.subscribe((data,fresh)=>{
  if(fresh)clearTimeout(to);
  if(store.dirty||store.writing)return;
  if(data==null&&!fresh)return;
  got=true;
  const inc=normal(data);
  const changed=JSON.stringify(inc)!==JSON.stringify(normal(S));
  S=inc;
  if(fresh&&!ready){ready=true;setSaved(BACKEND.savedText||'Saved');updUndo();refresh();return}
  if(changed)refresh();
 },err=>{clearTimeout(to);console.error('Progress store failed',err);if(!ready){useLocal('Saving in this browser only')}else{setSaved('Live sync stopped; reload to reconnect')}});
}
function persist(){if(!ready)return;store.dirty=true;setSaved('Saving…');clearTimeout(store.timer);store.timer=setTimeout(flush,700)}
async function flush(){
 if(store.writing){store.timer=setTimeout(flush,300);return}
 store.dirty=false;S.up=now();
 if(store.mode==='remote'&&!store.ro){
  store.writing=true;
  try{await BACKEND.save(clone(S));setSaved(BACKEND.savedText||'Saved')}
  catch(e){console.error('Save failed',e);const c=e&&e.code;if(c==='invalid_argument'){store.ro=true;setSaved('View only: changes aren’t saved')}else if(c==='quota_exceeded'){setSaved('Storage is full')}else{setSaved('Not saved, retrying…');store.writing=false;store.timer=setTimeout(flush,3000);return}}
  finally{store.writing=false}
 }else if(store.mode==='local'){try{localStorage.setItem(LKEY,JSON.stringify(S));setSaved('Saved in this browser only')}catch(e){setSaved('Not saved')}}
 updUndo();
}
function guard(){if(!ready){toast('Still loading your progress. Try again in a moment.');return false}return true}
function getp(p){let o=S;for(const k of p){if(o==null)return undefined;o=o[k]}return o}
function setp(p,v){let o=S;for(let i=0;i<p.length-1;i++){if(typeof o[p[i]]!=='object'||o[p[i]]===null)o[p[i]]={};o=o[p[i]]}if(v===undefined||v===null||v===''||v===false)delete o[p[p.length-1]];else o[p[p.length-1]]=v}
function change(ops,msg){
 if(!guard())return false;
 const cs=ops.map(([p,t])=>({p,f:getp(p),t:(t===''||t===null||t===false)?undefined:t})).filter(c=>JSON.stringify(c.f)!==JSON.stringify(c.t));
 if(!cs.length)return false;
 cs.forEach(c=>setp(c.p,c.t));
 if(msg){S.log.unshift({c:cs,m:msg,at:now()});S.log=S.log.slice(0,80)}
 persist();updUndo();return true;
}
function undo(){if(!guard())return;const i=S.log.findIndex(e=>e.c&&e.c.length);if(i<0)return;const e=S.log.splice(i,1)[0];e.c.slice().reverse().forEach(c=>setp(c.p,c.f));persist();updUndo();toast('Undone: '+e.m);refresh()}
function updUndo(){const b=$('undo');if(b)b.disabled=!ready||!S.log.some(e=>e.c&&e.c.length)}

/* ---------------- derived figures ---------------- */
const sv=id=>S.sk[id]||0;
const domSk=id=>SK.filter(k=>k.d===id);
const comp=id=>{const a=domSk(id);return a.reduce((x,k)=>x+sv(k.id)/2,0)/a.length};
const TOTMID=D.reduce((x,d)=>x+d.mid,0);
const overall=()=>D.reduce((x,d)=>x+d.mid*comp(d.id),0)/TOTMID;
function readP(mid){const m=MAN.modules[mid];if(!m)return null;const r=S.rd[mid]||{};return m.read.filter(s=>r[s]).length/m.read.length}
function bank(mid){
 const m=MAN.modules[mid];if(!m)return null;
 const ids=Object.keys(m.q),by={easy:[0,0,0],medium:[0,0,0],hard:[0,0,0]};let ans=0,ok=0;
 ids.forEach(id=>{const d=m.q[id];by[d][2]++;const r=S.qa[id];if(r){ans++;by[d][1]++;if(r.ok){ok++;by[d][0]++}}});
 return{total:ids.length,ans,ok,by,p:ans?ok/ans:null,done:ans===ids.length};
}
function bestMock(id){const a=((S.mk[id]||{}).att)||[];let b=null;a.forEach(x=>{const p=x.liveTot?x.live/x.liveTot:0;if(!b||p>b.p)b={...x,p}});return b}
function checks(){
 return [['Every domain at 80% or more',D.every(d=>comp(d.id)>=.8)],
 ['Every module read',MODS.every(m=>readP(m[0])===1)],
 ['Every question bank at 70% or more',MODS.every(m=>{const b=bank(m[0]);return b&&b.done&&b.p>=.7})],
 ['Every domain mock at 70% or more',MOCKS.slice(0,7).every(k=>{const b=bestMock(k[0]);return b&&b.p>=.7})],
 ['Full timed mock at 70% or more',(b=>!!b&&b.p>=.7)(bestMock('FULL'))]];
}
function next(){
 let best=null,bv=0;D.forEach(d=>{const v=d.mid*(1-comp(d.id));if(v>bv+1e-9){bv=v;best=d}});
 if(!best)return null;
 const oi=best.o.findIndex((o,i)=>o.s.some((s,si)=>sv(best.id+'-'+(i+1)+'-'+(si+1))<2));
 const left=best.o[oi].s.filter((s,si)=>sv(best.id+'-'+(oi+1)+'-'+(si+1))<2).length;
 return{d:best,o:best.o[oi],oi,left};
}
const modTitle=id=>{const m=MODS.find(x=>x[0]===id);return m?m[1]:id};

/* ---------------- content loading ---------------- */
const cache={};
// Content is bundled as lazy chunks: the Power Apps host blocks fetch() of the app's own files.
const LOADERS=import.meta.glob('./content/*.json',{import:'default'});
function load(name){if(!cache[name]){const f=LOADERS['./content/'+name+'.json'];cache[name]=(f?f():Promise.reject(new Error('No content '+name))).catch(e=>{delete cache[name];throw e})}return cache[name]}

/* ---------------- small UI helpers ---------------- */
let toastT=null;
function toast(t){const el=$('toast');el.textContent=t;el.classList.add('show');clearTimeout(toastT);toastT=setTimeout(()=>el.classList.remove('show'),3200)}
function ask(title,text,yes,no){return new Promise(res=>{const d=$('dlg');$('dlgt').textContent=title;$('dlgp').textContent=text;$('dlgyes').textContent=yes||'OK';$('dlgno').textContent=no||'Cancel';d.classList.add('open');const prev=document.activeElement;$('dlgyes').focus();const done=v=>{d.classList.remove('open');$('dlgyes').onclick=$('dlgno').onclick=null;document.removeEventListener('keydown',kd);if(prev&&prev.focus)prev.focus();res(v)};const kd=e=>{if(e.key==='Escape')done(false)};document.addEventListener('keydown',kd);$('dlgyes').onclick=()=>done(true);$('dlgno').onclick=()=>done(false)})}
function bar(p,cls,line){return `<div class="bar2"><i class="${cls||''}" style="width:${pct(p||0)}%"></i>${line?'<s></s>':''}</div>`}
function enhance(root){
 root.querySelectorAll('a[href^="http"]').forEach(a=>{a.target='_blank';a.rel='noopener'});
 root.querySelectorAll('pre.code').forEach(p=>{if(p.querySelector('.copy'))return;const b=document.createElement('button');b.type='button';b.className='copy';b.textContent='Copy';b.dataset.a='copy';p.appendChild(b)});
 runMermaid(root);
}
let mermaidP=null;
const isDark=()=>{const t=document.documentElement.dataset.theme;return t?t==='dark':matchMedia('(prefers-color-scheme: dark)').matches};
function runMermaid(root){
 const nodes=[...root.querySelectorAll('pre.mermaid:not([data-done])')];if(!nodes.length)return;
 if(!mermaidP){mermaidP=import('mermaid').then(x=>{const m=x.default;m.initialize({startOnLoad:false,securityLevel:'strict',theme:isDark()?'dark':'neutral',fontFamily:'Inter, sans-serif'});return m}).catch(()=>null)}
 mermaidP.then(m=>{if(!m)return;const live=nodes.filter(n=>n.isConnected);live.forEach(n=>n.setAttribute('data-done','1'));if(live.length)m.run({nodes:live}).catch(()=>{})});
}

/* ---------------- router ---------------- */
let R={p:'home'};
function parse(){
 const h=decodeURIComponent(location.hash.replace(/^#/,''));
 const [base,anchor]=h.split('--');
 let m;
 if(!base||base==='home')return{p:'home'};
 if(['skills','modules','mocks','seminars','labs','guide','log'].includes(base))return{p:base,a:anchor};
 if((m=base.match(/^m(\d\d)$/i)))return{p:'module',id:'M'+m[1],a:anchor};
 if((m=base.match(/^mock-(d\d|full)$/i)))return{p:'mock',id:m[1].toUpperCase()};
 if((m=base.match(/^s(\d)$/i)))return{p:'deck',id:'S'+m[1],n:parseInt(anchor||'1',10)||1};
 return{p:'home'};
}
function navCurrent(){const map={home:'home',skills:'skills',modules:'modules',module:'modules',mocks:'mocks',mock:'mocks',seminars:'seminars',deck:'seminars',labs:'labs',guide:'guide',log:'home'};const cur=map[R.p];document.querySelectorAll('#nav a').forEach(a=>{if(a.getAttribute('href')==='#'+cur)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')})}
let lastKey='';
function route(){
 const nr=parse();const key=JSON.stringify([nr.p,nr.id||'']);const samePage=key===lastKey;
 R=nr;lastKey=key;navCurrent();
 if(R.p!=='mock')stopTimer();
 if(samePage&&(R.p==='module'||R.p==='guide'||R.p==='labs'||R.p==='skills')&&R.a){scrollAnchor(R.a);return}
 render(true);
}
function scrollAnchor(a){
 if(!a)return;let id=a;if(/^5-/.test(a))id='questions';
 const el=document.getElementById(id);if(el)el.scrollIntoView({block:'start'});
}
function setLast(r,t){if(!ready)return;if(S.last&&S.last.r===r)return;S.last={r,t,at:now()};persist()}
function refresh(){updUndo();if(R.p==='mock'&&RUN)return;render(false)}
function render(nav){
 const y=window.scrollY,fid=document.activeElement&&document.activeElement.id;
 const v=$('view');
 const p=R.p;
 let out;
 try{
  if(p==='home')out=vHome();else if(p==='skills')out=vSkills();else if(p==='modules')out=vModules();else if(p==='mocks')out=vMocks();
  else if(p==='seminars')out=vSeminars();else if(p==='log')out=vLog();
  else if(p==='module'){vModule(nav);return}else if(p==='mock'){vMock(nav);return}else if(p==='deck'){vDeck(nav);return}
  else if(p==='labs'){vLabs(nav);return}else if(p==='guide'){vGuide(nav);return}
 }catch(e){out=`<div class="band"><p>Something went wrong showing this page.</p></div>`}
 v.innerHTML=out+foot();enhance(v);
 if(nav){window.scrollTo(0,0);if(R.a)scrollAnchor(R.a)}else{window.scrollTo(0,y);if(fid){const el=$(fid);if(el)el.focus({preventScroll:true})}}
}
function foot(){return `<div class="band" style="padding-top:0"><div class="in foot"><p>Skills follow the Microsoft Learn MB-500 study guide, version of 18 December 2026. A confident skill counts in full and a studying skill counts half; readiness weights each domain by the middle of its exam range. No exam date is set: book it when the five checks on the home screen are done.</p></div></div>`}

/* ---------------- home ---------------- */
function vHome(){
 const ov=overall(),c=checks(),ok=c.filter(x=>x[1]).length,nx=next(),cnt=[0,0,0];SK.forEach(k=>cnt[sv(k.id)]++);
 const band=`<section class="band top"><div class="in topg">
 <div class="tl"><h1>MB-500 study</h1><p class="sub">Finance and operations apps developer, skills measured as of 18 Dec 2026</p></div>
 <div class="read"><span class="num">${pct(ov)}<small>%</small></span><span class="cap">ready, weighted by each domain's share of the exam</span>
 <div class="meter" role="img" aria-label="${pct(ov)} percent ready"><i style="width:${pct(ov)}%"></i></div>
 <div class="stats"><div><b>${cnt[2]}</b><span>confident</span></div><div><b>${cnt[1]}</b><span>studying</span></div><div><b>${cnt[0]}</b><span>to do</span></div><div><b>${SK.length}</b><span>skills in all</span></div></div></div>
 <div class="next"><span class="lbl">Next up: the biggest gap by exam weight</span>${nx?`<a class="nx" href="#skills--obj-${nx.d.id}-${nx.oi}"><b>${nx.d.id} · ${esc(nx.o.n)}</b><span>${nx.o.m.join(' · ')}, ${nx.left} skill${nx.left===1?'':'s'} left, domain worth ${nx.d.w}</span></a>`:'<p class="ready">Every skill is confident</p>'}</div>
 <div class="gate"><span class="lbl">Ready to book: ${ok} of ${c.length} checks</span><ul>${c.map(([t,v])=>`<li class="${v?'ok':''}"><i aria-hidden="true"></i>${esc(t)}<span class="vh">${v?' (done)':' (not yet)'}</span></li>`).join('')}</ul>${ok===c.length?'<p class="ready">Ready to book the exam</p>':''}</div>
 </div></section>`;
 const grids=`<section class="band" aria-label="Skills by domain"><div class="in grids">${D.map(d=>{const a=domSk(d.id),p=comp(d.id),hot=nx&&nx.d.id===d.id;
 return `<a class="dom ${d.id.toLowerCase()}${hot?' hot':''}" href="#skills--dom-${d.id}" aria-label="${d.id} ${esc(d.n)}: ${pct(p)} percent"><span class="dh"><b>${d.id}</b><span class="w">${d.w}</span></span><span class="dn">${esc(d.n)}</span><span class="cells" aria-hidden="true">${a.map(k=>`<i class="c s${sv(k.id)}${S.fl[k.id]?' f':''}"></i>`).join('')}</span><span class="dp"><b>${pct(p)}%</b>${a.filter(k=>sv(k.id)===2).length} of ${a.length} confident</span>${hot?'<span class="hottag">Next up</span>':''}</a>`}).join('')}</div></section>`;
 const cont=S.last?`<a class="card" href="#${esc(S.last.r)}"><span class="meta">Continue where you left off</span><b>${esc(S.last.t)}</b></a>`:'';
 const mods=MODS.filter(m=>BUILT.has(m[0])).map(m=>{const r=readP(m[0]),b=bank(m[0]);return `<a class="card" href="#${m[0].toLowerCase()}"><span class="row2"><b>${m[0]} · ${esc(m[1])}</b><span class="mini">${b.ans?`<b>${pct(b.p)}%</b> of ${b.ans} answered`:`${b.total} questions`}</span></span><span class="meta">${pct(r)}% read</span>${bar(r,'sk')}</a>`}).join('');
 const mocks=MOCKS.filter(m=>MAN.mocks[m[0]]).map(m=>{const b=bestMock(m[0]);return `<a class="card" href="#mock-${m[0].toLowerCase()}"><span class="row2"><b>${esc(m[1])}</b><span class="mini">${b?`best <b>${pct(b.p)}%</b>`:'not sat yet'}</span></span>${b?bar(b.p,b.p<.7?'lo':'',true):''}</a>`}).join('');
 const acts=S.log.slice(0,6);
 return band+grids+`<section class="band" style="padding-top:0"><div class="in sec2"><div><h2>Study</h2><div class="cards">${cont}${mods}<a class="card" href="#modules"><b>All 22 modules</b><span class="meta">${BUILT.size} built, ${22-BUILT.size} still to come</span></a></div></div><div><h2>Practise</h2><div class="cards">${mocks}<a class="card" href="#seminars"><b>Seminar slides</b><span class="meta">Seminar 01 and 02, with speaker notes</span></a><a class="card" href="#labs"><b>Karoo labs</b><span class="meta">${LABS.slice(0,5).reduce((a,l)=>a+(num((S.lb[l[0]]||{}).sc)?S.lb[l[0]].sc:0),0)} of 50 marks so far</span></a></div><h2 style="margin-top:28px">Recent activity</h2>${acts.length?`<ol class="log">${acts.map(e=>`<li><time>${esc(fmt(e.at))}</time><span>${esc(e.m)}</span></li>`).join('')}</ol><p><a class="wl" href="#log">Full activity log</a></p>`:'<p class="empty">Nothing yet.</p>'}</div></div></section>`;
}

/* ---------------- syllabus ---------------- */
let F={f:'all',q:''};
function fOk(k){const v=sv(k.id);switch(F.f){case 'todo':return v===0;case 'study':return v===1;case 'conf':return v===2;case 'flag':return!!S.fl[k.id];case 'new':return!!k.tag;default:return true}}
function mlinks(ms){return ms.map(m=>BUILT.has(m)?`<a class="mlink" href="#${m.toLowerCase()}">Study ${m}</a>`:`<span class="mlink" title="Not built yet">${m}</span>`).join('')}
function skRow(k){const v=sv(k.id);return `<li><button type="button" id="st-${k.id}" class="st s${v}" data-a="cycle" data-k="${k.id}" aria-label="${esc(k.t)}: ${ST[v]}. Select to change."><i aria-hidden="true"></i>${ST[v]}</button><span class="tx">${esc(k.t)}${k.tag?`<em class="tag ${k.tag}">${k.tag==='new'?'New':'Changed'}</em>`:''}</span><button type="button" id="fl-${k.id}" class="fl${S.fl[k.id]?' on':''}" data-a="flag" data-k="${k.id}" aria-pressed="${!!S.fl[k.id]}">Revisit</button></li>`}
function skList(){
 const q=F.q.trim().toLowerCase();let any=false;
 const out=D.map(d=>{const os=d.o.map((o,oi)=>{const ks=SK.filter(k=>k.d===d.id&&k.o===oi&&fOk(k)&&(!q||k.t.toLowerCase().includes(q)||o.n.toLowerCase().includes(q)));if(!ks.length)return'';any=true;
  return `<div class="obj" id="obj-${d.id}-${oi}"><h3>${esc(o.n)} ${mlinks(o.m)}</h3><ul class="sk">${ks.map(skRow).join('')}</ul></div>`}).join('');
  if(!os)return'';const p=comp(d.id);
  return `<section class="dsec" id="dom-${d.id}"><h2><span>${d.id} · ${esc(d.n)}</span><span class="w">${d.w} of the exam, ${pct(p)}% ready</span></h2>${bar(p)}${os}</section>`}).join('');
 return any?out:'<p class="empty">Nothing matches. Clear the search or pick another filter.</p>';
}
function vSkills(){return `<div class="band page"><div class="in"><div class="ph"><h1>Syllabus</h1><p>All 81 skills on the 18 Dec 2026 outline. Select a status to move it along: to do, studying, confident.</p></div><div class="tools"><div class="chips" role="group" aria-label="Filter skills">${FIL.map(([k,n])=>`<button type="button" id="f-${k}" class="chip${F.f===k?' on':''}" aria-pressed="${F.f===k}" data-a="filter" data-f="${k}">${n}</button>`).join('')}</div><label class="search" for="q"><span class="vh">Search skills</span><input id="q" type="search" placeholder="Search skills" value="${esc(F.q)}" autocomplete="off"></label></div><div id="sklist">${skList()}</div></div></div>`}

/* ---------------- modules list ---------------- */
function vModules(){
 return `<div class="band page"><div class="in"><div class="ph"><h1>Modules</h1><p>${BUILT.size} of 22 study modules are built. Each has notes to read and a bank of practice questions that scores itself.</p></div>${D.map(d=>{const ms=MODS.filter(m=>m[2]===d.id);if(!ms.length)return'';return `<section class="dsec"><h2><span>${d.id} · ${esc(d.n)}</span><span class="w">${d.w}</span></h2>${ms.map(m=>{const b=bank(m[0]),r=readP(m[0]);
  return `<div class="mrow"><span class="id">${m[0]}</span><span class="t"><b>${esc(m[1])}</b>${m[3]?`<span>${esc(m[3])}</span>`:''}</span>${BUILT.has(m[0])?`<span class="mr"><span class="mini"><b>${pct(r)}%</b> read</span>${bar(r,'sk')}</span><span class="mq"><span class="mini">${b.ans?`<b>${pct(b.p)}%</b> right, ${b.ans} of ${b.total} answered`:`${b.total} questions`}</span>${b.ans?bar(b.p,b.p<.7?'lo':'',true):''}</span><span class="mo"><a class="btn small" href="#${m[0].toLowerCase()}">Open</a></span>`:`<span class="mr mini">Not built yet</span><span class="mq"></span><span class="mo"><a class="btn small" href="#${m[0].toLowerCase()}">Skills</a></span>`}</div>`}).join('')}</section>`}).join('')}</div></div>`;
}

/* ---------------- module reader ---------------- */
let QFILTER='all';const draft={},reveal=new Set();
async function vModule(nav){
 const v=$('view'),mid=R.id,meta=MODS.find(m=>m[0]===mid);
 if(!meta){location.hash='#modules';return}
 if(!BUILT.has(mid)){
  const objs=[];D.forEach(d=>d.o.forEach((o,oi)=>{if(o.m.includes(mid))objs.push({d,o,oi})}));
  v.innerHTML=`<div class="band page"><div class="in" style="max-width:760px"><div class="ph"><h1>${mid} · ${esc(meta[1])}</h1><p>This module isn't built yet. Ask Claude to build it and it will appear here with notes and practice questions.</p></div>${objs.map(x=>`<h3>${x.d.id} · ${esc(x.o.n)}</h3><ul class="sk">${x.o.s.map((s,si)=>skRow(SK.find(k=>k.id===x.d.id+'-'+(x.oi+1)+'-'+(si+1)))).join('')}</ul>`).join('')}</div></div>`+foot();
  if(nav)window.scrollTo(0,0);return;
 }
 if(nav)v.innerHTML='<p class="band loading">Loading the module…</p>';
 let m;try{m=await load(mid.toLowerCase())}catch(e){v.innerHTML='<div class="band"><p>Couldn’t load this module. Check your connection and try again.</p></div>';return}
 if(R.p!=='module'||R.id!==mid)return;
 setLast(mid.toLowerCase(),mid+' · '+meta[1]);
 const y=window.scrollY;
 v.innerHTML=`<div class="band page"><div class="reader"><aside class="rail" aria-label="Contents">${railHtml(m)}</aside><article class="doc"><h1>${esc(m.title)}</h1>${m.skills.length?`<ul class="skills">${m.skills.map(s=>`<li>${esc(s)}</li>`).join('')}</ul>`:''}${m.intro}${m.sections.map(s=>secHtml(m,s)).join('')}</article></div></div>`+foot();
 enhance(v);
 if(nav){window.scrollTo(0,0);if(R.a)scrollAnchor(R.a)}else window.scrollTo(0,y);
}
function railHtml(m){
 const r=readP(m.id),b=bank(m.id),rd=S.rd[m.id]||{};
 return `<div class="prog" id="mprog"><span class="mini"><b>${pct(r)}%</b> read · ${b.ans?`<b>${pct(b.p)}%</b> right (${b.ans}/${b.total})`:`${b.total} questions`}</span>${bar(r,'sk')}</div><ol class="toc">${m.sections.map(s=>`<li class="l2"><a href="#${m.id.toLowerCase()}--${s.kind==='questions'?'questions':s.id}" class="${rd[s.id]?'done':''}">${esc(s.kind==='questions'?'5. Practice questions':s.title)}</a></li>${(s.subs||[]).map(x=>`<li class="l3"><a href="#${m.id.toLowerCase()}--${x.id}">${esc(x.t)}</a></li>`).join('')}`).join('')}</ol>`;
}
function secHtml(m,s){
 if(s.kind==='questions')return `<section id="questions"><h2>5. Practice questions</h2><div id="bank">${bankHtml(m)}</div></section>`;
 const can=MAN.modules[m.id].read.includes(s.id),on=!!(S.rd[m.id]||{})[s.id];
 return `<section><h2 id="${s.id}">${esc(s.title)}</h2>${s.html}${can?`<div class="readbtn"><button type="button" id="rd-${s.id}" class="btn${on?' on':''}" data-a="read" data-m="${m.id}" data-s="${s.id}" aria-pressed="${on}">${on?'Read ✓':'Mark section as read'}</button></div>`:''}</section>`;
}
function bankHtml(m){
 const b=bank(m.id);
 const sum=`<div class="bsum">${['easy','medium','hard'].map(d=>`<div><b>${b.by[d][1]?pct(b.by[d][0]/b.by[d][1])+'%':'–'}</b><span>${DIFF[d]}: ${b.by[d][0]} right of ${b.by[d][1]} answered, ${b.by[d][2]} in all</span></div>`).join('')}<div><b>${b.ans?pct(b.p)+'%':'–'}</b><span>Overall: ${b.ok} of ${b.ans} answered, ${b.total} in all</span></div></div>`;
 const qs=m.questions.filter(q=>{const r=S.qa[q.id];switch(QFILTER){case 'easy':case 'medium':case 'hard':return q.d===QFILTER;case 'open':return!r;case 'wrong':return r&&!r.ok;default:return true}});
 return `${sum}<div class="tools"><div class="chips" role="group" aria-label="Filter questions">${QF.map(([k,n])=>`<button type="button" id="qf-${k}" class="chip${QFILTER===k?' on':''}" aria-pressed="${QFILTER===k}" data-a="qfilter" data-f="${k}">${n}</button>`).join('')}</div><button type="button" class="btn small" data-a="qreset" data-m="${m.id}">Reset this bank</button></div><p class="hint">Multiple-choice and Yes/No questions mark themselves. For goal series, ordering and hands-on activities, reveal the answer and mark yourself honestly.</p>${qs.length?qs.map(q=>qHtml(q)).join(''):'<p class="empty">No questions match this filter.</p>'}`;
}
function qHtml(q){
 const r=S.qa[q.id],done=!!r;let body='';
 if(q.kind==='mc'){
  const multi=q.ans.length>1,sel=done?(r.a||[]):(draft[q.id]||[]);
  body=`<div class="opts" role="${multi?'group':'radiogroup'}" aria-label="Options">${q.opts.map(o=>{const on=sel.includes(o.k);let cls='';if(done){if(q.ans.includes(o.k))cls=' right';else if(on)cls=' wrong'}return `<button type="button" class="opt${on?' on':''}${cls}" role="${multi?'checkbox':'radio'}" aria-checked="${on}" data-a="opt" data-q="${q.id}" data-k="${o.k}"${done?' disabled':''}><b>${o.k}</b><span>${o.h}</span></button>`}).join('')}</div>${multi&&!done?`<p class="hint">Choose ${q.ans.length}.</p>`:''}${done?'':`<div class="qa"><button type="button" class="btn primary small" data-a="check" data-q="${q.id}">Check answer</button></div>`}`;
 }else if(q.kind==='yn'){
  const sel=done?(r.a||[]):(draft[q.id]||[]);
  body=`<div class="yn">${q.rows.map((row,i)=>`<div class="ynr"><span>${row}</span><span class="seg" role="radiogroup" aria-label="Statement ${i+1}">${['Yes','No'].map(v=>{const on=sel[i]===v;let cls='';if(done){if(q.ans[i]===v)cls=' right';else if(on)cls=' wrong'}return `<button type="button" class="${on?'on':''}${cls}" role="radio" aria-checked="${on}" data-a="yn" data-q="${q.id}" data-i="${i}" data-v="${v}"${done?' disabled':''}>${v}</button>`}).join('')}</span></div>`).join('')}</div>${done?'':`<div class="qa"><button type="button" class="btn primary small" data-a="check" data-q="${q.id}">Check answer</button></div>`}`;
 }else{
  const shown=done||reveal.has(q.id);
  body=shown?(done?'':`<div class="qa"><span class="res">How did you do?</span><button type="button" class="btn small" data-a="self" data-q="${q.id}" data-v="1">${q.kind==='task'?'Done, meets the rubric':'I got it right'}</button><button type="button" class="btn small" data-a="self" data-q="${q.id}" data-v="0">Not yet</button></div>`):`<div class="qa"><button type="button" class="btn primary small" data-a="reveal" data-q="${q.id}">${q.kind==='task'?'Show model answer and rubric':'Show answer'}</button></div>`;
 }
 const res=done?`<div class="qa"><span class="res ${r.ok?'good':'bad'}">${r.ok?'Right':'Not yet'}</span><button type="button" class="btn small" data-a="retry" data-q="${q.id}">Try again</button></div>`:'';
 const showEx=done||reveal.has(q.id);
 return `<div class="q${done?(r.ok?' good':' bad'):''}" id="q-${q.id}"><div class="qh"><span class="qid">${q.tag}</span><span class="dif">${DIFF[q.d]}${q.kind==='task'?' · activity':''}</span>${q.retired?'<em class="tag ret">Retired skill</em>':''}</div><p class="qt">${q.title}</p>${q.stem?`<div class="qs">${q.stem}</div>`:''}${body}${res}${showEx?`<details class="expl" open><summary>${q.ansTitle||'Answer'}</summary><div class="doc">${q.expl}</div></details>`:''}</div>`;
}
function rerenderQ(mid,qid){
 load(mid.toLowerCase()).then(m=>{
  const q=m.questions.find(x=>x.id===qid);const el=$('q-'+qid);
  if(q&&el){el.outerHTML=qHtml(q);const ne=$('q-'+qid);if(ne)enhance(ne)}
  const bs=document.querySelector('#bank .bsum');if(bs){const tmp=document.createElement('div');tmp.innerHTML=bankHtml(m);bs.replaceWith(tmp.querySelector('.bsum'))}
  const pr=$('mprog');if(pr){const tmp=document.createElement('div');tmp.innerHTML=railHtml(m);pr.replaceWith(tmp.querySelector('.prog'))}
 });
}
function findQ(qid){const mid=qid.split('-')[0];return load(mid.toLowerCase()).then(m=>({m,q:m.questions.find(x=>x.id===qid)}))}

/* ---------------- mocks ---------------- */
let RUN=null,TICK=null;
const RKEY=id=>'mb500-run-'+id;
function vMocks(){
 return `<div class="band page"><div class="in"><div class="ph"><h1>Mock exams</h1><p>Timed, exam-format practice: a case study, standard items and a locked problem–solution series. Scores are saved here and feed the ready-to-book checks.</p></div><div class="mockc">${MOCKS.map(([id,t])=>{const m=MAN.mocks[id],b=bestMock(id),att=((S.mk[id]||{}).att||[]).length;
  return m?`<a class="card" href="#mock-${id.toLowerCase()}"><b>${esc(t)}</b><span class="meta">${m.count} items, ${m.minutes} minutes, ${m.live} live points (${m.total} in all)</span>${b?`<span class="mini">Best <b>${pct(b.p)}%</b> over ${att} attempt${att===1?'':'s'}</span>${bar(b.p,b.p<.7?'lo':'',true)}`:'<span class="mini">Not sat yet</span>'}</a>`:`<div class="card"><b>${esc(t)}</b><span class="meta">Not built yet. Ask Claude to build it.</span></div>`}).join('')}</div></div></div>`;
}
function allQs(mk){return mk.sections.flatMap(s=>s.qs)}
async function vMock(nav){
 const v=$('view'),id=R.id;
 if(!MAN.mocks[id]){location.hash='#mocks';return}
 if(nav&&!RUN)v.innerHTML='<p class="band loading">Loading the mock exam…</p>';
 let mk;try{mk=await load('mock-'+id.toLowerCase())}catch(e){v.innerHTML='<div class="band"><p>Couldn’t load this mock exam.</p></div>';return}
 if(R.p!=='mock'||R.id!==id)return;
 if(RUN&&RUN.id===id){if(!TICK)startTimer(mk);examView(mk);return}
 setLast('mock-'+id.toLowerCase(),mk.title);
 let saved=null;try{saved=JSON.parse(localStorage.getItem(RKEY(id))||'null')}catch(e){}
 const att=((S.mk[id]||{}).att)||[];
 const last=att[0];
 v.innerHTML=`<div class="band page"><div class="in" style="max-width:860px"><div class="ph"><h1>${esc(mk.title)}</h1><p>${mk.count} items, ${mk.total} points, ${mk.minutes} minutes. On the 18 Dec 2026 outline, ${mk.live} points still count; items on retired skills are marked in the review.</p></div>
 <div class="qa">${saved?`<button type="button" class="btn primary" data-a="mresume" data-m="${id}">Resume (${mmss(saved.left)} left)</button><button type="button" class="btn" data-a="mdiscard" data-m="${id}">Discard that attempt</button>`:`<button type="button" class="btn primary" data-a="mstart" data-m="${id}">Start the exam</button>`}</div>
 <div class="doc" style="margin-top:24px">${mk.intro}</div>
 ${att.length?`<h2 style="margin-top:32px">Your attempts</h2><ol class="log">${att.map((a,i)=>`<li><time>${esc(fmt(a.at))}</time><span><b>${pct(a.liveTot?a.live/a.liveTot:0)}%</b> on the new outline (${a.live} of ${a.liveTot}), ${a.sc} of ${a.tot} on all items, ${mmss(a.used)} used. <button type="button" class="btn small" data-a="mreview" data-m="${id}" data-i="${i}">Review</button></span></li>`).join('')}</ol>`:''}
 <div id="review"></div></div></div>`+foot();
 enhance(v);if(nav)window.scrollTo(0,0);
}
function startRun(id,mk,saved){
 RUN=saved||{id,sec:0,q:0,ans:{},flags:{},locked:{},left:mk.minutes*60,used:0,paused:false,screen:'q',tab:0};
 RUN.id=id;saveRun();startTimer(mk);examView(mk);window.scrollTo(0,0);
}
function saveRun(){if(!RUN)return;try{localStorage.setItem(RKEY(RUN.id),JSON.stringify(RUN))}catch(e){}}
function stopTimer(){clearInterval(TICK);TICK=null}
function startTimer(mk){stopTimer();TICK=setInterval(()=>{if(!RUN||RUN.paused)return;RUN.left--;RUN.used++;const t=$('timer');if(t){t.textContent=mmss(RUN.left);t.classList.toggle('low',RUN.left<300)}if(RUN.left%5===0)saveRun();if(RUN.left<=0){stopTimer();finishRun(mk,true)}},1000)}
function isSeries(sec){return /Problem/.test(sec.title)}
function examView(mk){
 const v=$('view'),sec=mk.sections[RUN.sec],q=sec.qs[RUN.q],series=isSeries(sec);
 const top=`<div class="examtop"><div class="in"><span><b>${esc(sec.title)}</b> · item ${RUN.q+1} of ${sec.qs.length}</span><span class="qa" style="margin:0"><span class="timer${RUN.left<300?' low':''}" id="timer" aria-label="Time left">${mmss(RUN.left)}</span><button type="button" class="btn small" data-a="mpause">${RUN.paused?'Resume':'Pause'}</button></span></div></div>`;
 if(RUN.paused){v.innerHTML=top+`<div class="paused"><h2>Paused</h2><p>The clock is stopped and the questions are hidden. The real exam has no pause.</p><button type="button" class="btn primary" data-a="mpause">Resume</button></div>`;return}
 if(RUN.screen==='review'){
  v.innerHTML=top+`<div class="band page"><div class="in" style="max-width:860px"><h2>Review: ${esc(sec.title)}</h2><p>Select an item to go back to it. After you end this section, you can't return to it.</p><div class="grid-n">${sec.qs.map((x,i)=>`<button type="button" class="${answered(x)?'ans':''}${RUN.flags[x.n]?' flag':''}" data-a="mgo" data-i="${i}" aria-label="Item ${i+1}${answered(x)?', answered':', not answered'}${RUN.flags[x.n]?', flagged':''}">${i+1}</button>`).join('')}</div><p class="mini">Answered: ${sec.qs.filter(answered).length} of ${sec.qs.length}. Flagged items have an orange dot.</p><div class="qa"><button type="button" class="btn" data-a="mgo" data-i="${RUN.q}">Back to item ${RUN.q+1}</button><button type="button" class="btn primary" data-a="mend">End section</button></div></div></div>`;
  return;
 }
 const caseHtml=sec.tabs?`<aside class="case" aria-label="Case study"><h2 style="font-size:22px">Case study · ${esc(sec.case)}</h2><div class="tabs" role="tablist">${sec.tabs.map((t,i)=>`<button type="button" role="tab" aria-selected="${RUN.tab===i}" class="${RUN.tab===i?'on':''}" data-a="mtab" data-i="${i}">${esc(t.t)}</button>`).join('')}</div><div class="doc" style="font-size:15px">${sec.tabs[RUN.tab||0].h}</div></aside>`:'';
 const locked=series&&RUN.locked[q.n];
 const nav=`<div class="qa" style="margin-top:20px">${!series&&RUN.q>0?`<button type="button" class="btn" data-a="mprev">Previous</button>`:''}${series?'':`<button type="button" class="btn" data-a="mflag" aria-pressed="${!!RUN.flags[q.n]}">${RUN.flags[q.n]?'Unflag':'Flag for review'}</button>`}${RUN.q<sec.qs.length-1?`<button type="button" class="btn primary" data-a="mnext">Next</button>`:(series?`<button type="button" class="btn primary" data-a="mend">Finish the exam</button>`:`<button type="button" class="btn primary" data-a="mrev">Review section</button>`)}</div>`;
 v.innerHTML=top+`<div class="band page"><div class="in"><div class="exam${caseHtml?'':' single'}">${caseHtml}<div>${RUN.q===0&&sec.intro?`<div class="doc" style="font-size:15px">${sec.intro}</div>`:''}<div class="q"><div class="qh"><span class="qid">Question ${q.n}</span><span class="dif">${esc(q.type)}</span></div><div class="doc qs" style="font-size:16px">${q.stem}</div>${examInput(q,locked)}</div>${nav}</div></div></div></div>`;
 enhance(v);
}
function answered(q){const a=RUN.ans[q.n];if(a==null)return false;if(Array.isArray(a))return a.some(x=>x!=null&&x!=='');return true}
function examInput(q,locked){
 const a=RUN.ans[q.n],dis=locked?' disabled':'';
 if(q.kind==='mc'){const sel=a||[],multi=q.pick>1;return `<div class="opts" role="${multi?'group':'radiogroup'}">${q.opts.map(o=>{const on=sel.includes(o.k);return `<button type="button" class="opt${on?' on':''}" role="${multi?'checkbox':'radio'}" aria-checked="${on}" data-a="mopt" data-k="${o.k}"${dis}><b>${o.k}</b><span>${o.h}</span></button>`}).join('')}</div>${multi?`<p class="hint">Choose ${q.pick}.</p>`:''}`}
 if(q.kind==='yn'){const sel=a||[];return `<div class="yn">${q.rows.map((r,i)=>`<div class="ynr"><span>${r}</span><span class="seg" role="radiogroup" aria-label="Statement ${i+1}">${['Yes','No'].map(v=>`<button type="button" class="${sel[i]===v?'on':''}" role="radio" aria-checked="${sel[i]===v}" data-a="myn" data-i="${i}" data-v="${v}"${dis}>${v}</button>`).join('')}</span></div>`).join('')}</div>`}
 if(q.kind==='hot'){const sel=a||[];return `<div>${q.rows.map((r,i)=>`<div class="hotr"><label for="hot-${q.n}-${i}">${r.label}</label><select id="hot-${q.n}-${i}" data-a="mhot" data-i="${i}"${dis}><option value="">Select…</option>${r.opts.map((o,j)=>`<option value="${j}"${sel[i]===j?' selected':''}>${esc(o.replace(/<[^>]+>/g,''))}</option>`).join('')}</select></div>`).join('')}</div>`}
 if(q.kind==='order'){const sel=a||[];return `<div class="doc" style="font-size:15px"><p><strong>Actions</strong></p><ul>${q.acts.map(x=>`<li>${x}</li>`).join('')}</ul></div><p><strong>Answer area</strong></p>${Array.from({length:q.slots},(_,i)=>`<div class="slot"><b>${i+1}</b><label for="ord-${q.n}-${i}" class="vh">Step ${i+1}</label><select id="ord-${q.n}-${i}" data-a="mord" data-i="${i}"${dis}><option value="">Select an action…</option>${q.acts.map((x,j)=>`<option value="${j}"${sel[i]===j?' selected':''}>${esc(x.replace(/<[^>]+>/g,''))}</option>`).join('')}</select></div>`).join('')}`}
 return '';
}
function scoreQ(q,a){
 if(a==null)return 0;
 if(q.kind==='mc'){if(q.pick===1)return(a[0]&&a[0]===q.ans[0])?q.pts:0;return a.filter(x=>q.ans.includes(x)).length*(q.pts/q.ans.length)}
 if(q.kind==='yn'||q.kind==='hot'||q.kind==='order'){const n=q.ans.length;return q.ans.reduce((s,x,i)=>s+(a[i]===x?1:0),0)*(q.pts/n)}
 return 0;
}
async function finishRun(mk,timeout){
 stopTimer();
 const r=RUN;const qs=allQs(mk);let sc=0,live=0;const ans={};
 qs.forEach(q=>{const p=scoreQ(q,r.ans[q.n]);sc+=p;if(!q.retired)live+=p;ans[q.n]=r.ans[q.n]??null});
 const by={};mk.skills.forEach(s=>{by[s.skill]=[s.qs.reduce((x,n)=>x+scoreQ(qs.find(q=>q.n===n),r.ans[n]),0),s.pts,s.retired?1:0]});
 const att={at:now(),sc:Math.round(sc*10)/10,tot:mk.total,live:Math.round(live*10)/10,liveTot:mk.live,used:r.used,by,ans};
 const list=[att,...(((S.mk[mk.id]||{}).att)||[])].slice(0,6);
 try{localStorage.removeItem(RKEY(mk.id))}catch(e){}
 RUN=null;
 change([[['mk',mk.id,'att'],list]],`Mock ${mk.id}: ${pct(att.live/att.liveTot)}% on the new outline (${att.live}/${att.liveTot})`);
 if(timeout)toast('Time is up. Your answers were scored.');
 await vMock(false);showReview(mk,att);
}
function showReview(mk,att){
 const el=$('review');if(!el)return;
 const qs=allQs(mk);
 el.innerHTML=`<h2 style="margin-top:32px" id="result">Result, ${esc(fmt(att.at))}</h2><div class="resbig"><div class="fig"><span class="num">${pct(att.live/att.liveTot)}<small>%</small></span><span>on the 18 Dec 2026 outline: ${att.live} of ${att.liveTot} points</span></div><div class="fig"><b>${pct(att.sc/att.tot)}%</b><span>all items: ${att.sc} of ${att.tot}</span></div><div class="fig"><b>${mmss(att.used)}</b><span>time used</span></div></div>${bar(att.live/att.liveTot,att.live/att.liveTot<.7?'lo':'',true)}
 <h3 style="margin-top:24px">By skill area</h3><div class="tw"><table class="stbl"><tr><th>Skill</th><th>Points</th><th></th></tr>${Object.entries(att.by).map(([k,v])=>`<tr><td>${esc(k)}${v[2]?' <em class="tag ret">Retired</em>':''}</td><td style="white-space:nowrap">${Math.round(v[0]*10)/10} of ${v[1]}</td><td style="width:30%">${bar(v[1]?v[0]/v[1]:0,v[1]&&v[0]/v[1]<.7?'lo':'')}</td></tr>`).join('')}</table></div>
 <h3 style="margin-top:24px">Every item</h3>${qs.map(q=>{const a=att.ans[q.n],p=scoreQ(q,a);const cls=p>=q.pts?'good':(p>0?'part':'bad');return `<details class="q"><summary><span class="qid">Question ${q.n}</span> <span class="mark ${cls}">${Math.round(p*10)/10} of ${q.pts}</span>${q.retired?' <em class="tag ret">Retired skill</em>':''} <span class="mini">${esc(q.skill)}</span></summary><div class="doc" style="font-size:16px;margin-top:10px">${q.stem}<p><strong>Your answer:</strong> ${esc(yourAns(q,a))}</p>${q.expl}</div></details>`}).join('')}`;
 enhance(el);el.scrollIntoView({block:'start'});
}
function yourAns(q,a){
 if(a==null||(Array.isArray(a)&&!a.some(x=>x!=null&&x!=='')))return 'no answer';
 const strip=s=>String(s).replace(/<[^>]+>/g,'');
 if(q.kind==='mc')return a.join(', ');
 if(q.kind==='yn')return a.map((x,i)=>(i+1)+'. '+(x||'–')).join(' · ');
 if(q.kind==='hot')return a.map((x,i)=>x==null||x===''?'–':strip(q.rows[i].opts[x])).join(' · ');
 if(q.kind==='order')return a.map((x,i)=>(i+1)+'. '+(x==null||x===''?'–':strip(q.acts[x]))).join('  ');
 return '';
}

/* ---------------- seminars ---------------- */
function vSeminars(){
 return `<div class="band page"><div class="in"><div class="ph"><h1>Seminar slides</h1><p>The two seminar decks as readable pages: each slide's text and tables, with the speaker notes underneath. Diagrams and pictures from the PDFs aren't included.</p></div><div class="mockc">${Object.entries(MAN.decks).map(([id,d])=>{const seen=Object.keys((S.sv||{})[id]||{}).length;return `<a class="card" href="#${id.toLowerCase()}"><b>${esc(d.title)}</b><span class="meta">${esc(d.scope)}, ${d.slides} slides</span><span class="mini">${seen} of ${d.slides} viewed</span>${bar(seen/d.slides,'sk')}</a>`}).join('')}</div></div></div>`;
}
async function vDeck(nav){
 const v=$('view'),id=R.id;if(!MAN.decks[id]){location.hash='#seminars';return}
 let d;try{d=await load(id.toLowerCase())}catch(e){v.innerHTML='<div class="band"><p>Couldn’t load the slides.</p></div>';return}
 if(R.p!=='deck'||R.id!==id)return;
 const n=Math.min(Math.max(1,R.n||1),d.slides.length),s=d.slides[n-1];
 if(ready){const seen=(S.sv[id]||{});if(!seen[n]){S.sv[id]={...seen,[n]:1};persist()}}
 setLast(id.toLowerCase()+'--'+n,d.title+', slide '+n);
 const seen=S.sv[id]||{};
 const keepScroll=document.querySelector('.slist');const st=keepScroll?keepScroll.scrollTop:0;
 v.innerHTML=`<div class="band page"><div class="in"><div class="ph"><h1>${esc(d.title)}</h1><p>${esc(d.scope)}. Use the arrow keys or the buttons to move between slides.</p></div><div class="deck"><nav class="slist" aria-label="Slides"><ol>${d.slides.map(x=>`<li><a href="#${id.toLowerCase()}--${x.n}" aria-current="${x.n===n}" class="${seen[x.n]?'seen':''}"><span>${x.n}</span><span>${esc(x.t||x.k||'Slide')}</span></a></li>`).join('')}</ol></nav><div><article class="slide" aria-label="Slide ${n}">${s.k?`<div class="k">${esc(s.k)}</div>`:''}<h2>${esc(s.t)}</h2>${s.h}${s.src?`<p class="src">${esc(s.src)}</p>`:''}</article><div class="snav"><a class="btn" href="#${id.toLowerCase()}--${Math.max(1,n-1)}"${n===1?' aria-disabled="true" tabindex="-1" style="opacity:.5;pointer-events:none"':''}>Previous</a><span class="mini">Slide <b>${n}</b> of ${d.slides.length}</span><a class="btn primary" href="#${id.toLowerCase()}--${Math.min(d.slides.length,n+1)}"${n===d.slides.length?' aria-disabled="true" tabindex="-1" style="opacity:.5;pointer-events:none"':''}>Next</a></div>${s.notes?`<section class="notes"><h3>Speaker notes</h3>${s.notes}</section>`:''}</div></div></div></div>`+foot();
 const sl=document.querySelector('.slist');if(sl){if(keepScroll)sl.scrollTop=st;const cur=sl.querySelector('[aria-current=true]');if(cur&&!keepScroll)cur.scrollIntoView({block:'center'})}
 if(nav&&!keepScroll)window.scrollTo(0,0);
}

/* ---------------- labs ---------------- */
async function vLabs(nav){
 const v=$('view');let L;try{L=await load('labs')}catch(e){v.innerHTML='<div class="band"><p>Couldn’t load the labs.</p></div>';return}
 if(R.p!=='labs')return;
 const y=window.scrollY,fid=document.activeElement&&document.activeElement.id;
 const tot=LABS.slice(0,5).reduce((a,l)=>a+(num((S.lb[l[0]]||{}).sc)?S.lb[l[0]].sc:0),0);
 const row=(id,title,ch)=>{const r=S.lb[id]||{};return `<div class="lab" id="lab-${id}"><div class="labh"><span class="lt"><b>${esc(title)}</b>${ch?'':'<span class="meta">Broken X++ and slow designs to rewrite, after M22</span>'}</span><label for="ls-${id}"><span class="vh">Status</span><select id="ls-${id}" data-a="lst" data-l="${id}">${LST.map(([k,n])=>`<option value="${k}"${(r.st||'todo')===k?' selected':''}>${n}</option>`).join('')}</select></label>${id==='L01'?'<span></span>':`<label class="sc1" for="lsc-${id}"><span class="vh">Mark out of 10</span><input id="lsc-${id}" type="number" inputmode="numeric" min="0" max="10" step="1" value="${num(r.sc)?r.sc:''}" data-a="lsc" data-l="${id}">/10</label>`}</div><label class="labn" for="ln-${id}" style="display:block"><span class="vh">Notes</span><input id="ln-${id}" type="text" placeholder="Notes" value="${esc(r.nt||'')}" data-a="lnt" data-l="${id}"></label>${ch&&ch.fb?`<div class="callout c-success" style="margin-top:12px"><div class="ct">Feedback</div><div class="cb-body doc" style="font-size:15px">${ch.fb}</div></div>`:''}${ch?`<details class="brief"><summary>The brief</summary><div class="doc">${ch.html}</div></details>`:''}</div>`};
 v.innerHTML=`<div class="band page"><div class="in" style="max-width:900px"><div class="ph"><h1>Karoo labs</h1><p>Hands-on challenges in your <b>KarooMining</b> model, marked out of 10: <b>${tot} of 50</b> so far.</p></div><div class="doc">${L.intro}</div>${L.challenges.map(c=>row(c.id,c.title.replace(/\((.*)\)/,'· $1'),c)).join('')}${row('L01','L01 · Code and debug simulations',null)}<div class="doc" style="margin-top:24px"><h2>Handing in</h2>${L.handin}</div></div></div>`+foot();
 enhance(v);if(nav){window.scrollTo(0,0);if(R.a)scrollAnchor(R.a)}else{window.scrollTo(0,y);if(fid){const el=$(fid);if(el)el.focus({preventScroll:true})}}
}

/* ---------------- guide and log ---------------- */
async function vGuide(nav){
 const v=$('view');let G;try{G=await load('guide')}catch(e){v.innerHTML='<div class="band"><p>Couldn’t load the guide.</p></div>';return}
 if(R.p!=='guide')return;
 v.innerHTML=`<div class="band page"><div class="reader"><aside class="rail" aria-label="Contents"><ol class="toc">${G.sections.map(s=>`<li class="l2"><a href="#guide--${s.id}">${esc(s.title)}</a></li>`).join('')}</ol></aside><article class="doc"><h1>Exam guide</h1><p>The map before the territory: seven domains, twenty-two modules, one line at 700.</p>${G.sections.map(s=>`<section id="${s.id}"><h2>${esc(s.title)}</h2>${s.html}</section>`).join('')}${G.sources}</article></div></div>`+foot();
 enhance(v);if(nav){window.scrollTo(0,0);if(R.a)scrollAnchor(R.a)}
}
function vLog(){return `<div class="band page"><div class="in" style="max-width:860px"><div class="ph"><h1>Activity</h1><p>Your last ${S.log.length} changes. Undo, in the top bar, steps back through the ones that can be undone.</p></div>${S.log.length?`<ol class="log">${S.log.map(e=>`<li><time>${esc(fmt(e.at))}</time><span>${esc(e.m)}</span></li>`).join('')}</ol>`:'<p class="empty">No changes yet.</p>'}</div></div>`}

/* ---------------- events ---------------- */
const clampN=(v,lo,hi)=>{if(v==='')return undefined;const n=Math.round(Number(v));return isFinite(n)?Math.max(lo,Math.min(hi,n)):undefined};
document.addEventListener('click',async e=>{
 const b=e.target.closest('[data-a]');if(!b||b.disabled||b.tagName==='SELECT'||b.tagName==='INPUT')return;
 const a=b.dataset.a;
 if(a==='undo'){undo();return}
 if(a==='copy'){const pre=b.closest('pre');const txt=[...pre.childNodes].filter(n=>n!==b).map(n=>n.textContent).join('');try{await navigator.clipboard.writeText(txt);b.textContent='Copied'}catch(err){b.textContent='Copy failed'}setTimeout(()=>{b.textContent='Copy'},1500);return}
 if(a==='cycle'){const k=SK.find(x=>x.id===b.dataset.k);if(!k)return;const n=(sv(k.id)+1)%3;if(change([[['sk',k.id],n||undefined]],k.d+': '+short(k.t)+' → '+ST[n]))refresh();return}
 if(a==='flag'){const k=SK.find(x=>x.id===b.dataset.k);if(!k)return;const on=!S.fl[k.id];if(change([[['fl',k.id],on||undefined]],k.d+': '+short(k.t)+(on?' flagged to revisit':' unflagged')))refresh();return}
 if(a==='filter'){F.f=b.dataset.f;render(false);return}
 if(a==='read'){const m=b.dataset.m,s=b.dataset.s,on=!(S.rd[m]||{})[s];if(change([[['rd',m,s],on?1:undefined]],null)){b.classList.toggle('on',on);b.setAttribute('aria-pressed',on);b.textContent=on?'Read ✓':'Mark section as read';load(m.toLowerCase()).then(md=>{const pr=$('mprog');const rail=document.querySelector('.rail');if(rail)rail.innerHTML=railHtml(md)})}return}
 if(a==='qfilter'){QFILTER=b.dataset.f;load(R.id.toLowerCase()).then(m=>{$('bank').innerHTML=bankHtml(m);enhance($('bank'))});return}
 if(a==='qreset'){const m=b.dataset.m;const ok=await ask('Reset this question bank?','This clears your answers for every question in '+m+'. Your skill statuses and reading progress stay as they are.','Reset','Keep my answers');if(!ok)return;const md=await load(m.toLowerCase());const ops=md.questions.filter(q=>S.qa[q.id]).map(q=>[['qa',q.id],undefined]);if(ops.length&&change(ops,m+' question bank reset')){md.questions.forEach(q=>{delete draft[q.id];reveal.delete(q.id)});$('bank').innerHTML=bankHtml(md);enhance($('bank'));const rail=document.querySelector('.rail');if(rail)rail.innerHTML=railHtml(md)}return}
 if(a==='opt'){const{q}=await findQ(b.dataset.q);if(!q||S.qa[q.id])return;let sel=(draft[q.id]||[]).slice();const k=b.dataset.k;if(q.ans.length>1){sel=sel.includes(k)?sel.filter(x=>x!==k):[...sel,k]}else sel=[k];draft[q.id]=sel;rerenderQ(q.id.split('-')[0],q.id);return}
 if(a==='yn'){const{q}=await findQ(b.dataset.q);if(!q||S.qa[q.id])return;const sel=(draft[q.id]||[]).slice();sel[+b.dataset.i]=b.dataset.v;draft[q.id]=sel;rerenderQ(q.id.split('-')[0],q.id);return}
 if(a==='check'){if(!guard())return;const{q}=await findQ(b.dataset.q);if(!q)return;const sel=draft[q.id]||[];
  if(q.kind==='mc'){if(!sel.length){toast('Pick an answer first.');return}const ok=sel.length===q.ans.length&&sel.every(x=>q.ans.includes(x));setp(['qa',q.id],{ok:ok?1:0,a:sel.slice().sort(),at:now()})}
  else if(q.kind==='yn'){if(q.rows.some((r,i)=>!sel[i])){toast('Answer every statement first.');return}const ok=q.ans.every((x,i)=>sel[i]===x);setp(['qa',q.id],{ok:ok?1:0,a:sel,at:now()})}
  persist();rerenderQ(q.id.split('-')[0],q.id);return}
 if(a==='reveal'){reveal.add(b.dataset.q);rerenderQ(b.dataset.q.split('-')[0],b.dataset.q);return}
 if(a==='self'){if(!guard())return;setp(['qa',b.dataset.q],{ok:+b.dataset.v,at:now()});persist();rerenderQ(b.dataset.q.split('-')[0],b.dataset.q);return}
 if(a==='retry'){if(!guard())return;const id=b.dataset.q;setp(['qa',id],undefined);delete draft[id];reveal.delete(id);persist();rerenderQ(id.split('-')[0],id);return}
 // mocks
 if(a==='mstart'||a==='mresume'){const id=b.dataset.m;const mk=await load('mock-'+id.toLowerCase());let saved=null;if(a==='mresume'){try{saved=JSON.parse(localStorage.getItem(RKEY(id))||'null')}catch(err){}}startRun(id,mk,saved);return}
 if(a==='mdiscard'){const ok=await ask('Discard this attempt?','Your answers so far are thrown away and nothing is scored.','Discard','Keep it');if(!ok)return;try{localStorage.removeItem(RKEY(b.dataset.m))}catch(err){}render(false);return}
 if(a==='mreview'){const id=b.dataset.m;const mk=await load('mock-'+id.toLowerCase());const att=(((S.mk[id]||{}).att)||[])[+b.dataset.i];if(att)showReview(mk,att);return}
 if(!RUN)return;
 const mk=await load('mock-'+RUN.id.toLowerCase());const sec=mk.sections[RUN.sec],q=sec.qs[RUN.q];
 if(a==='mpause'){RUN.paused=!RUN.paused;saveRun();examView(mk);return}
 if(a==='mtab'){RUN.tab=+b.dataset.i;saveRun();examView(mk);return}
 if(a==='mopt'){let sel=(RUN.ans[q.n]||[]).slice();const k=b.dataset.k;if(q.pick>1){if(sel.includes(k))sel=sel.filter(x=>x!==k);else if(sel.length<q.pick)sel.push(k);else{toast('You can choose '+q.pick+'. Clear one first.');return}}else sel=[k];RUN.ans[q.n]=sel;saveRun();examView(mk);return}
 if(a==='myn'){const sel=(RUN.ans[q.n]||[]).slice();sel[+b.dataset.i]=b.dataset.v;RUN.ans[q.n]=sel;saveRun();examView(mk);return}
 if(a==='mflag'){RUN.flags[q.n]=!RUN.flags[q.n];saveRun();examView(mk);return}
 if(a==='mprev'){if(RUN.q>0)RUN.q--;saveRun();examView(mk);window.scrollTo(0,0);return}
 if(a==='mnext'){if(isSeries(sec)){if(!answered(q)){const ok=await ask('Move on without answering?','In this section an item locks as soon as you move on.','Move on','Stay');if(!ok)return}RUN.locked[q.n]=1}RUN.q++;saveRun();examView(mk);window.scrollTo(0,0);return}
 if(a==='mrev'){RUN.screen='review';saveRun();examView(mk);return}
 if(a==='mgo'){RUN.q=+b.dataset.i;RUN.screen='q';saveRun();examView(mk);window.scrollTo(0,0);return}
 if(a==='mend'){const last=RUN.sec===mk.sections.length-1;const open=sec.qs.filter(x=>!answered(x)).length;const ok=await ask(last?'Finish the exam?':'End this section?',(open?open+' item'+(open===1?' is':'s are')+' not answered. ':'')+(last?'Your answers will be scored.':"You can't come back to this section."),last?'Finish':'End section','Go back');if(!ok)return;if(isSeries(sec))RUN.locked[q.n]=1;if(last){finishRun(mk,false);return}RUN.sec++;RUN.q=0;RUN.screen='q';RUN.tab=0;saveRun();examView(mk);window.scrollTo(0,0);return}
});
document.addEventListener('change',e=>{
 const t=e.target,a=t.dataset&&t.dataset.a;if(!a)return;
 if(a==='lst'){if(change([[['lb',t.dataset.l,'st'],t.value==='todo'?undefined:t.value]],t.dataset.l+' set to '+t.selectedOptions[0].textContent))render(false);return}
 if(a==='lsc'){const v=clampN(t.value,0,10),ops=[[['lb',t.dataset.l,'sc'],v]];if(v!==undefined)ops.push([['lb',t.dataset.l,'st'],'marked']);if(change(ops,t.dataset.l+' mark '+(v===undefined?'cleared':v+'/10')))render(false);return}
 if(a==='lnt'){change([[['lb',t.dataset.l,'nt'],t.value.trim()]],t.dataset.l+' notes updated');return}
 if(!RUN)return;
 load('mock-'+RUN.id.toLowerCase()).then(mk=>{const q=mk.sections[RUN.sec].qs[RUN.q];const sel=(RUN.ans[q.n]||[]).slice();sel[+t.dataset.i]=t.value===''?null:+t.value;RUN.ans[q.n]=sel;saveRun()});
});
document.addEventListener('input',e=>{if(e.target.id==='q'){F.q=e.target.value;const l=$('sklist');if(l)l.innerHTML=skList()}});
document.addEventListener('keydown',e=>{
 if(e.key==='Enter'&&e.target.tagName==='INPUT'&&e.target.type!=='search')e.target.blur();
 if(R.p==='deck'&&!['INPUT','SELECT','TEXTAREA'].includes(e.target.tagName)&&!$('dlg').classList.contains('open')){const n=R.n||1,max=MAN.decks[R.id].slides;if(e.key==='ArrowRight'&&n<max){location.hash='#'+R.id.toLowerCase()+'--'+(n+1)}else if(e.key==='ArrowLeft'&&n>1){location.hash='#'+R.id.toLowerCase()+'--'+(n-1)}}
});
window.addEventListener('hashchange',route);
window.addEventListener('beforeunload',()=>{if(RUN)saveRun()});
route();
initStore();
}
