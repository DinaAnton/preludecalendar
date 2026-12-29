/* Doukas Drive 2027: dates, holidays, saving and sync, page views, menus and forms */
const MIN='2026-12-28';
const MN=['January','February','March','April','May','June','July','August','September','October','November','December'],MG=MN;
const MS=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const DN=['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'],DS=['Mo','Tu','We','Th','Fr','Sa','Su'];
const TINT=['#dcebf8','#d5def2','#f5dbe5','#e4d8f0','#dfecd0','#f8e6ad','#f9d3bd','#c3e4ec','#efd7ac','#f1c7a6','#cfdfcb','#d6d9f0'];
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const D=s=>{const[a,b,c]=s.split('-');return new Date(+a,b-1,+(c||1),12)};
const plus=(s,n)=>{const d=D(s);d.setDate(d.getDate()+n);return iso(d)};
const wd=s=>(D(s).getDay()+6)%7, mon=s=>plus(s,-wd(s)), ymOf=s=>s.slice(0,7);
const today=()=>iso(new Date()), years=()=>C.pages?.years||[2027], lastY=()=>Math.max(...years()), MAX=()=>plus(mon(lastY()+'-12-31'),6), clamp=s=>s<MIN?MIN:s>MAX()?MAX():s;
const dim=ym=>{const[a,b]=ym.split('-');return new Date(+a,+b,0).getDate()};
const addM=(ym,n)=>{const[a,b]=ym.split('-');return iso(new Date(+a,b-1+n,1,12)).slice(0,7)};
const nice=s=>`${DN[wd(s)]}, ${D(s).getDate()} ${MN[D(s).getMonth()]}`;
const short=s=>`${D(s).getDate()} ${MS[D(s).getMonth()]}`;
/* Greek holidays and name days for any year, worked out from Orthodox Easter */
const EAS={},easter=y=>{if(EAS[y])return EAS[y];const a=y%4,b=y%7,c=y%19,d=(19*c+15)%30,e=(2*a+4*b-d+34)%7,m=Math.floor((d+e+114)/31),k=(d+e+114)%31+1;return EAS[y]=iso(new Date(y,m-1,k+13,12))};
const HFIX={'01-01':'New Year’s Day','01-06':'Epiphany','03-25':'Greek Independence Day','05-01':'Labour Day','08-15':'Assumption Day','10-28':'Ohi Day','12-25':'Christmas Day','12-26':'Second Day of Christmas'};
const NFIX={'01-01':'Vasilis, Vasiliki','01-06':'Fotis, Fotini','01-07':'Yannis, Ioanna','01-17':'Antonis, Antonia','01-18':'Thanasis, Athanasia','01-20':'Efthymis, Efthymia','01-25':'Grigoris','02-10':'Charalambos, Chara','03-17':'Alexis','03-25':'Vangelis, Evangelia','05-05':'Irini','05-21':'Konstantinos, Eleni','06-29':'Petros, Pavlos','06-30':'Apostolos','07-01':'Anargyros','07-07':'Kyriaki, Kyriakos','07-17':'Marina','07-20':'Ilias','07-22':'Markella, Magdalini','07-24':'Christina','07-26':'Paraskevi, Voula','07-27':'Pantelis','08-06':'Sotiris, Sotiria','08-15':'Maria, Panagiotis, Despina','08-26':'Natalia','08-30':'Alexandros, Alexandra','09-14':'Stavros, Stavroula','09-17':'Sofia, Elpida, Agapi','09-20':'Stathis, Efstathia','09-24':'Thekla','10-03':'Dionysis','10-18':'Loukas','10-20':'Gerasimos','10-26':'Dimitris, Dimitra','11-08':'Michalis, Angelos, Angeliki','11-09':'Nektarios, Nektaria','11-14':'Filippos','11-25':'Katerina','11-26':'Stelios, Styliani','11-30':'Andreas','12-04':'Varvara','12-05':'Savvas','12-06':'Nikos, Nikoleta','12-09':'Anna','12-12':'Spyros, Spyridoula','12-15':'Lefteris, Eleftheria','12-17':'Dionysis','12-22':'Anastasia','12-24':'Evgenia','12-25':'Christos, Christina','12-26':'Manolis, Emmanouela','12-27':'Stefanos, Stefania'};
const YC={};
function cal(y){
  if(YC[y])return YC[y];
  const h={},x={},n={},sun=(m,k)=>{const a=`${y}-${pad(m)}-01`;return plus(a,6-wd(a)+7*(k-1))},lastSun=m=>{const a=`${y}-${pad(m)}-${dim(y+'-'+pad(m))}`;return plus(a,-((wd(a)+1)%7))};
  const H=(s,t)=>h[s]=h[s]?t+', '+h[s]:t,X=(s,t)=>x[s]=x[s]?x[s]+', '+t:t,N=(s,t)=>n[s]=n[s]?n[s]+', '+t:t;
    const E=easter(y),P=d=>plus(E,d);for(const k in HFIX)h[y+'-'+k]=HFIX[k];for(const k in NFIX)n[y+'-'+k]=NFIX[k];
    H(P(-48),'Clean Monday');H(P(-2),'Good Friday');H(P(-1),'Holy Saturday');H(E,'Orthodox Easter');H(P(1),'Easter Monday');H(P(49),'Pentecost');H(P(50),'Whit Monday');
    X(y+'-02-14','Valentine’s Day');X(P(-59),'Tsiknopempti (Smoky Thursday)');X(P(-49),'Last Sunday of Carnival');X(P(-7),'Palm Sunday');X(lastSun(3),'Clocks go forward one hour');X(lastSun(10),'Clocks go back one hour');X(sun(5,2),'Mother’s Day');X(sun(6,3),'Father’s Day');X(y+'-11-17','Polytechnic Day');X(y+'-12-24','Christmas Eve');X(y+'-12-31','New Year’s Eve');
    N(P(-43),'Theodoros, Theodora');N(P(-8),'Lazaros');N(P(-7),'Vaios, Dafni');N(E,'Anastasis, Lambros, Paschalis');N(y+'-04-23'<=E?P(1):y+'-04-23','Giorgos, Georgia');N(y+'-04-25'<=E?P(2):y+'-04-25','Markos');N(P(5),'Zoi');N(P(7),'Thomas');
  return YC[y]={h,x,n};
}
const hol=s=>cal(+s.slice(0,4)).h[s]||'',ext=s=>cal(+s.slice(0,4)).x[s]||'',nam=s=>cal(+s.slice(0,4)).n[s]||'';
/* 2027 has its own note for each day. In other years the feasts keep theirs and the rest move round within their month */
const NKEEP='01-01 01-06 02-14 03-08 03-24 03-25 04-01 04-22 08-14 08-15 08-16 09-14 10-26 10-27 10-28 11-08 11-17 11-25 12-06 12-21 12-24 12-25 12-26 12-31'.split(' ');
const NFEAST={'-59':'03-04','-49':'03-14','-48':'03-15','-7':'04-25','-6':'04-26','-3':'04-29','-2':'04-30',0:'05-02',1:'05-03',2:'05-04'};
const NSOLO=/\b(Holy|Easter|Carnival|kite|lagana|Epitaphios|Pentecost|bank holiday|Mother|Clocks|Christmas|New Year|three holidays|Friday|Sunday|Tuesday|Wednesday|weekend|Weekend|Yesterday|First|first day|last night|Tonight, blanket|Halfway through|Middle of|Mid-|First month|Last|last page|Hello|Goodnight|month|Forty days|One year|year|Half the year|longest|parade|Equal day|end of the month|yesterday|tomorrow|Close the|Welcome|the feast|leftover)\b/;
const NMON=m=>Array.from({length:31},(_,i)=>m+'-'+pad(i+1)).filter(k=>NOTES['2027-'+k]&&!NKEEP.includes(k)&&!Object.values(NFEAST).includes(k)&&!['05-01','05-09','06-20','06-21'].includes(k)&&!NSOLO.test(NOTES['2027-'+k])).map(k=>NOTES['2027-'+k]);
const NANY=['02-08','02-09','02-11','02-15','02-17','02-18','02-25','03-19','03-22','03-23','03-29','03-30','04-13','04-14','04-16','04-21','05-10','05-13','05-17','05-24','06-10','09-17','09-18','09-21','09-22','09-26','09-27','10-12','10-18','10-20','10-24','11-18','11-24'].map(k=>'2027-'+k);
const noteOf=s=>{if(NOTES[s])return NOTES[s];const y=+s.slice(0,4),k=s.slice(5);if(NKEEP.includes(k))return NOTES['2027-'+k];const f=NFEAST[Math.round((D(s)-D(easter(y)))/864e5)];if(f)return NOTES['2027-'+f];const m=k.slice(0,2),p=NMON(m),d=+k.slice(3)-1;return d<p.length?p[(d+(y-2027)*5)%p.length]:NOTES[NANY.filter(x=>x.slice(5,7)!==m)[(d-p.length+(+m)*3+y*7)%(NANY.length-6)]]};

const MEM={},LSOK=(()=>{try{localStorage.setItem('dd27.t','1');return localStorage.getItem('dd27.t')==='1'}catch{return false}})();
let lsFail=false;
const LS={get(k){if(k in MEM)return MEM[k];try{return JSON.parse(localStorage.getItem('dd27.'+k))}catch{return null}},set(k,v){MEM[k]=v;try{localStorage.setItem('dd27.'+k,JSON.stringify(v));if(k==='pend')lsFail=false}catch{if(k==='pend')lsFail=true}}};
const SOLO=location.protocol==='file:'||!/(claudeusercontent\.com|claude\.ai|claude\.com|frame\.localhost)$/.test(location.hostname);
const PREF=['look','bg'],SELF='./';
const obj=v=>v&&typeof v==='object'&&!Array.isArray(v);
const merge=(a,b)=>{const o={...(a||{})};for(const k in b)o[k]=obj(b[k])&&obj(o[k])?merge(o[k],b[k]):b[k];return o};
let C=LS.get('cache')||{},srv={},pend=LS.get('pend')||{},fly={},live=false,db=null,mode='wait',why='',busy={},timers={},fails=0,ct;
for(const k in pend)C[k]=merge(C[k],pend[k]);
const cache=()=>{clearTimeout(ct);if(idb)return;ct=setTimeout(()=>LS.set('cache',Object.fromEntries(Object.entries(C).filter(x=>!x[0].startsWith('k-')))),800)};
const savePend=()=>{const all={...fly};for(const k in pend)all[k]=merge(all[k],pend[k]);LS.set('pend',all)};
function put(doc,patch){C[doc]=merge(C[doc],patch);pend[doc]=merge(pend[doc],patch);savePend();cache();sched(doc,500)}
function sched(doc,ms){clearTimeout(timers[doc]);timers[doc]=setTimeout(()=>flush(doc),ms)}
let idb=null,soloErr=false;
const idbOpen=()=>new Promise((y,n)=>{const q=indexedDB.open('dd27',1);q.onupgradeneeded=()=>q.result.createObjectStore('docs');q.onsuccess=()=>y(q.result);q.onerror=()=>n(q.error);q.onblocked=()=>n(Error('blocked'));setTimeout(()=>n(Error('slow')),5000)});
const idbAll=()=>new Promise((y,n)=>{const o={},q=idb.transaction('docs').objectStore('docs').openCursor();q.onsuccess=()=>{const c=q.result;if(c){o[c.key]=c.value;c.continue()}else y(o)};q.onerror=()=>n(q.error)});
const idbMerge=(k,p)=>new Promise((y,n)=>{const t=idb.transaction('docs','readwrite'),o=t.objectStore('docs'),q=o.get(k);let v;q.onsuccess=()=>{v=merge(q.result,p);o.put(v,k)};t.oncomplete=()=>y(v);t.onerror=t.onabort=()=>n(t.error||Error('save'))});
async function soloLoad(first){
  try{
    if(first)idb=await idbOpen();const o=await idbAll(),was=JSON.stringify(C);
    if(first)for(const k in C)if(!(k in o)&&C[k])await idbMerge(k,o[k]=C[k]);
    if(first&&window.SEED&&!LS.get('seed'+SEED.at)){for(const k in SEED.docs)o[k]=await idbMerge(k,merge(SEED.docs[k],merge(o[k],C[k])));LS.set('seed'+SEED.at,1)}
    C={...C,...o};for(const k in pend)C[k]=merge(C[k],pend[k]);
    if(first){Object.keys(pend).forEach(k=>sched(k,50));try{localStorage.removeItem('dd27.cache')}catch{}}
    return JSON.stringify(C)!==was;
  }catch(e){if(first)idb=null;console.warn('idb',e);return false}
}
async function soloFlush(doc){
  if(!idb){if(lsFail!==soloErr){soloErr=lsFail;banner()}return}if(busy[doc]||!pend[doc])return;busy[doc]=1;const p=fly[doc]=pend[doc];delete pend[doc];
  try{const v=await idbMerge(doc,p);delete fly[doc];C[doc]=pend[doc]?merge(v,pend[doc]):v;if(soloErr){soloErr=false;banner()}if(!LS.get('kept')){LS.set('kept',1);navigator.storage?.persist?.().catch(()=>{})}}
  catch(e){pend[doc]=merge(p,pend[doc]);delete fly[doc];fails++;soloErr=true;banner();sched(doc,Math.min(60000,3000*fails))}
  savePend();busy[doc]=0;if(pend[doc]&&!soloErr)sched(doc,300);
}
document.addEventListener('visibilitychange',async()=>{if(!document.hidden&&idb&&await soloLoad())remote()});
async function flush(doc){
  if(mode==='solo')return soloFlush(doc);
  if(!db||busy[doc]||!pend[doc])return;
  busy[doc]=1;const ink=doc.startsWith('k-'),ref=db.doc((ink?'ink/':'diary/')+doc);let p=null;
  try{
    if(ink?!(doc in srv):!live){const s=await ref.get();if(s.metadata?.fromCache)throw{code:'offline'};srv[doc]=s.exists?JSON.parse(JSON.stringify(s.data())):null;C[doc]=merge(srv[doc]||{},pend[doc])}
    p=fly[doc]=pend[doc];delete pend[doc];
    if(srv[doc])await ref.update(p);else await ref.set(C[doc]);
    srv[doc]=merge(srv[doc],p);fails=0;delete fly[doc];savePend();if(mode!=='ok'){mode='ok';banner()}
  }catch(e){
    if(p){pend[doc]=merge(p,pend[doc]);delete fly[doc]}savePend();fails++;why=e?.code||'save';
    if(fails>2&&mode!=='err'){mode='err';banner()}
    if(e?.code!=='quota_exceeded')sched(doc,Math.min(60000,1500*2**Math.min(fails,6)));
  }
  busy[doc]=0;if(pend[doc]&&!fails)sched(doc,300);
}
const nap=ms=>new Promise(r=>setTimeout(r,ms));
async function connect(){
  setTimeout(ready,1500);
  if(SOLO&&!window.claude){const ch=await soloLoad(true);mode='solo';ready();banner();if(ch){look();remote()}Object.keys(pend).forEach(k=>sched(k,50));return}
  setTimeout(()=>{if(mode==='wait'){mode='slow';banner()}},12000);
  for(let i=0;!window.claude?.use;i++){await nap(i<50?200:2000);if(i===60){why='no-runtime';mode='local';ready();banner()}}
  try{db=await claude.use('db')}catch(e){why=e?.code||'use'}
  if(!db){why=why||'null';mode='local';ready();banner();return}
  why='';listen(0);setTimeout(fetchAll,6000);setInterval(()=>{if(!document.hidden)fetchAll()},45000);
}
function take(docs){
  const m={},was=JSON.stringify(C),keep={};docs.forEach(x=>{m[x.id]=JSON.parse(JSON.stringify(x.data()))});
  for(const k in srv)if(k.startsWith('k-'))m[k]=srv[k];for(const k in C)if(k.startsWith('k-'))keep[k]=C[k];
  srv=m;C={...m,...keep};for(const k in C)if(!C[k])delete C[k];
  for(const src of[fly,pend])for(const k in src)C[k]=merge(C[k],src[k]);cache();return JSON.stringify(C)!==was;
}
async function fetchAll(){if(live||!db)return;try{const s=await db.collection('diary').get();if(live||s.metadata?.fromCache)return;const ch=take(s.docs);if(mode!=='ok'){mode='ok';banner()}Object.keys(pend).forEach(k=>sched(k,100));ready();if(ch){look();remote()}}catch(e){why=e?.code||'get'}}
function listen(n){
  db.collection('diary').onSnapshot(s=>{
    n=0;if(s.metadata.fromCache&&!s.docs.length)return;
    const ch=take(s.docs);
    if(!s.metadata.fromCache){const first=!live;live=true;if(mode!=='ok'){mode='ok';banner()}if(first)Object.keys(pend).forEach(k=>sched(k,50))}
    ready();if(ch){look();remote()}
  },e=>{ 
    live=false;why=e?.code||'error';if(n>=2){mode='slow';banner()}ready();
    if(n<12)setTimeout(()=>listen(n+1),Math.min(60000,2000*2**n));else{mode='local';banner()}
  });
}
let stale=false;
const typing=()=>{const a=document.activeElement;return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)&&a.closest('#book')};
function remote(){if(typing()||drag||fx){stale=true}else render()}
addEventListener('focusout',()=>setTimeout(()=>{if(stale&&!typing()&&!fx){stale=false;render()}},60));

const yOf=()=>cur<'2027'?2027:+cur.slice(0,4)>lastY()?lastY():+cur.slice(0,4);
const busyY=y=>{const a=y+'-01-04',f=o=>Object.entries(o||{}).some(([d,v])=>d.replace(/^[dwm]-/,'')>=a.slice(0,7)&&v&&(!Array.isArray(v)||v.length));return Object.keys(C).some(k=>(/^[dsb]-/.test(k)&&k.slice(2,6)===String(y)&&f(C[k]))||(k.startsWith('k-')&&k.includes('-'+y)))||!!C.pages?.['in'+y]||f(C.months)||f(C.weeks)||tasks().some(t=>!t.r&&t.d>=a)};
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,6);
const day=s=>C['d-'+ymOf(s)]?.[s]||{}, setDay=(s,p)=>put('d-'+ymOf(s),{[s]:p});
const week=()=>C.weeks?.[mon(cur)]||{}, setWeek=p=>put('weeks',{[mon(cur)]:p});
const month=()=>C.months?.[ymOf(cur)]||{}, setMonth=p=>put('months',{[ymOf(cur)]:p});
const lst=k=>C.pages?.[k]||[], setLst=(k,v)=>put('pages',{[k]:v});
const habits=()=>(C.pages?.habits)||[];
const tasks=()=>{const o=[];for(const k in C)if(k.startsWith('t-'))for(const i in C[k])if(C[k][i])o.push({id:i,...C[k][i]});return o};
const setTask=(id,p)=>put('t-'+id.slice(0,7),{[id]:p});
const getTask=id=>C['t-'+id.slice(0,7)]?.[id];
const newTask=p=>{const id=ymOf(today())+'_'+uid();setTask(id,{o:Date.now(),...p});return id};
function occurs(t,s){
  if(!t.r)return t.d===s;
  if(s<t.d||(t.u&&s>t.u)||t.sk?.[s])return false;
  const a=D(t.d),b=D(s);
  if(t.r==='d')return true;
  if(t.r==='wd')return wd(s)<5;
  if(t.r==='w')return wd(t.d)===wd(s);
  if(t.r==='m')return b.getDate()===Math.min(a.getDate(),dim(ymOf(s)));
  return t.d.slice(5)===s.slice(5);
}
const isDone=(t,s)=>!!(t.r?t.dn?.[s]:t.k);
const tasksOn=(s,all=tasks())=>all.filter(t=>occurs(t,s)).sort((a,b)=>(b.p?1:0)-(a.p?1:0)||a.o-b.o);
const evs=()=>Object.entries(C.events||{}).filter(e=>e[1]).map(([id,e])=>({id,...e}));
const evOn=s=>evs().filter(e=>e.md===s.slice(5));
const EVK={b:['Birthday','i-cake'],n:['Celebration','i-star'],t:['Trip','i-trip'],c:['Car','i-tool'],i:['Important','i-flag']};
const MOOD=[['Great','i-sun','#fae3a0'],['Good','i-fair','#cfe4f8'],['Calm','i-sea','#bfe3e6'],['Tough','i-storm','#c3cee0'],['Tired','i-moon','#d9d4ef']];
const HAB=[['Water','i-glass'],['Walk','i-walk'],['Reading','i-book'],['Early night','i-moon'],['Fresh air','i-air'],['Music','i-note'],['A calm drive','i-wheel'],['Tidy car','i-wash'],['Plan a trip','i-map']];
const RPT={'':'No',d:'Every day',wd:'Weekdays',w:'Every week',m:'Every month',y:'Every year'};

let view='day',cur=clamp(today()),sub={day:'l',week:'p',month:'g'},pg='rep',drag=null,stk=false,sel=null,cat='road';
let nar={get matches(){return !printing&&innerWidth<980}},printing=false,ret=null;
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const I={down:'M12 4v11M7.500 11l4.500 4.500L16.500 11M4.500 16.500V18a2 2 0 002 2h11a2 2 0 002-2v-1.500',book:'M6 3.5h11.5v17H6a2 2 0 01-2-2v-13a2 2 0 012-2zM8 3.500v17M12.800 14.500l-2.600-2.700c-1.600-1.800.9-4.200 2.600-2.200 1.700-2 4.200.4 2.600 2.200z',sheet:'M7 4h10a3 3 0 013 3v7l-6 6H7a3 3 0 01-3-3V7a3 3 0 013-3zM20 14h-3a3 3 0 00-3 3v3',watch:'M12 7a7 7 0 100 14 7 7 0 000-14zM12 7V3.500M9.500 3.500h5M12 11v3.200l2 1.200M17.800 8.200l1.300-1.300',gear:'M12 8.500a3.500 3.500 0 100 7 3.500 3.500 0 000-7zM19.400 13.500l1.600 1.200-1.800 3.100-1.900-.700-1.700 1-.300 2h-3.600l-.300-2-1.700-1-1.900.700L3 14.700l1.600-1.200v-3L3 9.300l1.800-3.100 1.900.700 1.700-1 .300-2h3.600l.300 2 1.700 1 1.900-.700L21 9.300l-1.600 1.200z',turn:'M19 12a7 7 0 11-2.300-5.200M19 4v4h-4',size:'M8 16L16 8M16 13V8h-5M8 11v5h5',l:'M15 5l-7 7 7 7',r:'M9 5l7 7-7 7',star:'M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.9-5.2 2.9 1-5.9L3.5 9.7l5.9-.8z',grab:'M9 6h.01M15 6h.01M9 12h.01M15 12h.01M9 18h.01M15 18h.01',x:'M6 6l12 12M18 6L6 18',find:'M11 4a7 7 0 100 14 7 7 0 000-14zM16.2 16.2L20.5 20.5',sm:'M4 12a8 8 0 018-8h8v8a8 8 0 01-8 8 8 8 0 01-8-8zM20 4c-4 0-7 3-7 8',clock:'M12 6a7.5 7.5 0 100 15 7.5 7.5 0 000-15zM12 10v4l2.5 1.5M5 3.5L2.5 6M19 3.5L21.5 6',menu:'M4 7h16M4 12h16M4 17h16',plus:'M12 5v14M5 12h14',heart:'M12 20s-7.5-4.6-7.5-10A4.3 4.3 0 0112 7.3 4.3 4.3 0 0119.5 10c0 5.400-7.5 10-7.5 10z'};
const ic=n=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
const as=p=>window.FILES?.[p]||p;
const st=n=>`<img src="${as(`st/${n}.webp`)}" alt="" loading="lazy">`;
const seg=(k,o)=>`<div class="seg">${o.map(([v,n])=>`<button data-a="sub" data-k="${k}" data-v="${v}" aria-pressed="${sub[k]===v}">${n}</button>`).join('')}</div>`;
const nav=(t,s,p,n)=>`<div class="head"><button class="ib" data-a="step" data-v="-1" aria-label="${p}">${ic('l')}</button><div><h1>${t}</h1>${s?`<p class="soft">${s}</p>`:''}</div><button class="ib" data-a="step" data-v="1" aria-label="${n}">${ic('r')}</button></div>`;

function li(t,s,full){
  const k=isDone(t,s),info=[t.h,t.r&&full?RPT[t.r]:''].filter(Boolean).join(' · ');
  return `<li data-id="${t.id}" data-d="${s}" class="${k?'done':''}"><button class="ck" role="checkbox" aria-checked="${k}" aria-label="Done: ${esc(t.x)}" data-a="tick"></button><button class="tx" data-a="edit"><span>${esc(t.x)}</span>${info?`<small>${esc(info)}</small>`:''}${full&&t.n?`<small>${esc(t.n)}</small>`:''}</button>${full?`<button class="star" data-a="star" aria-pressed="${!!t.p}" aria-label="Priority">${ic('star')}</button><span class="grab" aria-hidden="true">${ic('grab')}</span>`:''}</li>`;
}
function mini(ym,o={}){
  const n=dim(ym),f=wd(ym+'-01'),all=o.dots?tasks():[];
  let h=o.head===false?'':DS.map(x=>`<b>${x}</b>`).join('');
  for(let i=1;i<=n;i++){const s=`${ym}-${pad(i)}`,ok=s>=MIN&&s<=MAX(),m=o.mood&&day(s).m;
    h+=`<button ${ok?'':'disabled'} data-a="go" data-v="${s}" aria-label="${nice(s)}" class="${hol(s)||wd(s)===6?'hol ':''}${s===today()?'now ':''}${s===cur&&o.sel?'sel ':''}${(o.dots&&all.some(t=>!t.r&&t.d===s))||evOn(s).length?'dot':''}" style="${i===1?`grid-column:${f+1};`:''}${m?`background:${MOOD[m-1][2]};color:#43291f`:''}">${i}</button>`}
  return `<div class="mini">${h}</div>`;
}
function slip(s){
  const d=day(s),fut=s>today();
  if(fut)return `<div class="env">${st('i-mail')}<div><h2>Your daily note</h2><p class="soft">Opens ${s===plus(today(),1)?'tomorrow':'on '+short(s)}. No peeking.</p></div></div>`;
  if(!d.op)return `<button class="env" data-a="note">${st('i-mail')}<div><h2>You have a note</h2><p class="soft">Tap to open it</p></div></button>`;
  if(d.nt==='p')return `<button class="slip" data-a="note" aria-label="See the note larger">${esc(noteOf(s))}</button>`;
  return `<button class="env small" data-a="note">${st(d.fv?'i-safe':'i-open')}<div><h3>${d.fv?'Your note is in the safe':'You read it and folded it'}</h3><p class="soft">Tap to see it again</p></div></button>`;
}
const list=(k,arr,ph,o={})=>`<div class="list" data-l="${k}">${arr.map((x,i)=>`<div class="${x.k?'done':''}" data-i="${i}"><button class="ck" role="checkbox" aria-checked="${!!x.k}" aria-label="Done: ${esc(x.x)}" data-a="ltick"></button><button class="tx" data-a="ledit"><span>${esc(x.x)}</span></button><button class="x" data-a="ldel" aria-label="Delete: ${esc(x.x)}">${ic('x')}</button></div>`).join('')}</div><form class="add" data-f="list" data-k="${k}"><input id="a-${k}" placeholder="${ph}" aria-label="${ph}" maxlength="200" autocomplete="off"><button class="btn q">Add</button></form>${o.sug?sug(k,arr,o.sug):''}`;
const sug=(k,arr,s)=>{const r=s.filter(x=>!arr.some(y=>y.x===x)).slice(0,5);return r.length&&arr.length<4?`<div class="chips" style="margin-top:10px">${r.map(x=>`<button data-a="lsug" data-k="${k}" data-v="${esc(x)}">+ ${esc(x)}</button>`).join('')}</div>`:''};
const area=(k,v,ph,rows=4)=>`<textarea id="x-${k}" data-s="${k}" rows="${rows}" maxlength="3000" placeholder="${ph}" aria-label="${ph}">${esc(v)}</textarea>`;

const LI={shop:[()=>week().shop||[],v=>setWeek({shop:v})],goals:[()=>month().g||[],v=>setMonth({g:v})]};
const L_=k=>LI[k]||[()=>lst(k),v=>setLst(k,v)];

const V={
day(){
  const s=cur,d=day(s),all=tasks(),ts=tasksOn(s,all),dn=ts.filter(t=>isDone(t,s)).length,n=D(s),hb=habits();
  const old=s===clamp(today())&&s===today()?all.filter(t=>!t.r&&!t.k&&t.d<s):[];
  const tags=[hol(s)&&`<span class="tag hol">${hol(s)}</span>`,ext(s)&&`<span class="tag">${ext(s)}</span>`,nam(s)&&`<span class="tag">Name day: ${nam(s)}</span>`,...evOn(s).map(e=>`<span class="tag hol">${EVK[e.t]?.[0]||''}: ${esc(e.x)}</span>`)].filter(Boolean).join(' ');
  const note=`<section class="b" style="${nar.matches?'margin:0 0 18px':''}">${slip(s)}</section>`;
  const m=D(s).getMonth()+1;
  let body='';
  if(sub.day==='l')body=`${old.length&&LS.get('leave')!==s?`<div class="carry"><span>${old.length===1?'1 left from before':`${old.length} left from before`}</span><button class="btn sp" data-a="carry">Move here</button><button class="btn l" data-a="leave">Leave</button></div>`:''}
    ${ts.length?`<div class="row sm soft" style="margin-bottom:6px"><div class="bar" style="flex:1"><i style="width:${dn/ts.length*100}%"></i></div>${dn===ts.length?'All done. Well done!':`${dn} of ${ts.length}`}</div>`:''}
    <ul class="t" id="tl">${ts.map(t=>li(t,s,1)).join('')}</ul>${ts.length?'':'<p class="empty">A clean page. What would you like to happen today?</p>'}
    <form class="add" data-f="task"><input id="nt" placeholder="New task" aria-label="New task" maxlength="200" autocomplete="off" enterkeyhint="done"><button class="btn">Add</button></form>
`;
  if(sub.day==='h')body=`<div class="hrs">${Array.from({length:18},(_,i)=>i+6).map(h=>`<span>${pad(h)}:00</span><div>${ts.filter(t=>t.h&&+t.h.slice(0,2)===h).map(t=>`<button class="tag" data-a="edit" data-id="${t.id}" data-d="${s}">${t.h} ${esc(t.x)}</button>`).join('')}<input id="h${h}" data-h="${h}" value="${esc(d.h?.[h])}" aria-label="Plan for ${h}:00" maxlength="120" autocomplete="off"></div>`).join('')}</div>`;
  if(sub.day==='n')body=area('note',d.n,'How was the day? Write anything you like…',16);
  if(printing)body=`<ul class="t">${ts.map(t=>li(t,s,1)).join('')}</ul>${Object.values(d.h||{}).some(Boolean)?`<section class="b"><h2>Schedule</h2><div class="hrs">${Object.entries(d.h).filter(x=>x[1]).sort((a,b)=>a[0]-b[0]).map(([h,x])=>`<span>${pad(h)}:00</span><div class="hand">${esc(x)}</div>`).join('')}</div></section>`:''}${d.n?`<section class="b"><h2>Notes</h2>${area('note',d.n,'',4)}</section>`:''}`;
  const R=`${nav(n.getDate()+' '+MN[m-1],DN[wd(s)]+(s===today()?', today':''),'Previous day','Next day')}
    ${tags?`<div class="row wrap" style="gap:6px;margin:0 0 14px">${tags}</div>`:''}
    ${s!==today()?`<button class="btn l" data-a="today" style="margin:-6px 0 6px">Go to today</button>`:''}${nar.matches?note:''}
    ${seg('day',[['l','Tasks'],['h','Hours'],['n','Notes']])}${body}`;
  const L=`<div class="duo">${picBox(s,m)}${mini(ymOf(s),{sel:1,dots:1})}</div>
    ${nar.matches?'':note}
    <section class="b"><h2>Mood</h2><div class="pick">${MOOD.map((x,i)=>`<button data-a="mood" data-v="${i+1}" aria-pressed="${d.m===i+1}">${st(x[1])}${x[0]}</button>`).join('')}</div></section>
    <section class="b"><div class="row"><h2>Habits</h2><button class="btn l sp" data-a="habits">${hb.length?'Change':'Choose'}</button></div>
    ${hb.length?`<div class="pick h">${hb.map(x=>`<button data-a="hab" data-v="${x.id}" aria-pressed="${!!d.b?.[x.id]}">${st(x.s)}${esc(x.x)}</button>`).join('')}</div>`:'<p class="soft">Small things you want to do often, like drinking water or walking.</p>'}</section>${dayX(s)}`;
  return[L,R];
},
week(){
  const a=mon(cur),ds=Array.from({length:7},(_,i)=>plus(a,i)),w=week(),all=tasks();
  const top=nav(`${short(a)} – ${short(ds[6])}`,'Week','Previous week','Next week')+seg('week',[['p','Plan'],['m','Meals'],['r','Review']]);
  if(sub.week==='m'){const ml=['Breakfast','Lunch','Dinner','Snack'];return[top+ds.map((s,i)=>`<h3>${DN[i]}</h3><div class="meal">${ml.map((m,j)=>`<label>${m}<textarea id="ml${i}${j}" data-ml="${i}${j}" rows="2" maxlength="160">${esc(w.ml?.[`${i}${j}`])}</textarea></label>`).join('')}</div>`).join(''),
    `<div class="row">${st('i-basket').replace('<img','<img width="52"')}<h1>Shopping</h1></div><section class="b">${list('shop',w.shop||[],'What’s missing?')}</section>`]}
  if(sub.week==='r'){
    let tot=0,ok=0,nt=0;const mc={};ds.forEach(s=>{const t=tasksOn(s,all);tot+=t.length;ok+=t.filter(x=>isDone(x,s)).length;const d=day(s);if(d.op)nt++;if(d.m)mc[d.m]=(mc[d.m]||0)+1});
    const hb=habits();
    return[top+[['a','What went well?'],['b','What was hard?'],['c','What would I change next week?'],['d','I’m proud of…']].map(([k,q])=>`<section class="b" style="margin-top:14px"><h2>${q}</h2>${area('wr-'+k,w.rv?.[k],'A few words are enough',3)}</section>`).join(''),
    `<h1>Your week</h1><div class="sum" style="margin-top:18px"><div><b>${ok}/${tot}</b>tasks</div><div><b>${nt}/7</b>notes</div><div><b>${Object.values(mc).reduce((x,y)=>x+y,0)}/7</b>moods</div></div>
    ${Object.keys(mc).length?`<div class="row wrap">${Object.entries(mc).map(([k,n])=>`<span class="tag" style="background:${MOOD[k-1][2]};color:#43291f">${MOOD[k-1][0]} ${n}</span>`).join('')}</div>`:''}
    <section class="b"><h2>Habits</h2>${hb.length?hb.map(h=>{const n=ds.filter(s=>day(s).b?.[h.id]).length;return`<div class="row" style="min-height:40px"><span style="width:38%">${esc(h.x)}</span><div class="bar" style="flex:1"><i style="width:${n/7*100}%"></i></div><span class="soft sm">${n}/7</span></div>`}).join(''):'<p class="empty">You haven’t chosen any habits yet.</p>'}</section>`]}
  const box=(s,i)=>{const t=tasksOn(s,all),e=[hol(s),...evOn(s).map(x=>x.x)].filter(Boolean).join(', ');return`<div class="day ${s===today()?'now':''}"><div class="row"><button class="go" data-a="go" data-v="${s}">${DN[i]} ${D(s).getDate()}</button>${e?`<span class="tag hol">${esc(e)}</span>`:''}<button class="ib sp" data-a="new" data-v="${s}" aria-label="New task, ${DN[i]}">${ic('plus')}</button></div><ul class="t">${t.map(x=>li(x,s)).join('')}</ul></div>`};
  return[top+ds.slice(0,4).map(box).join(''),ds.slice(4).map((s,i)=>box(s,i+4)).join('')+`<section class="b"><h2>This week I mostly want to</h2>${area('wf',w.f,'One thing worth its space',3)}</section>`];
},
month(){
  const ym=ymOf(cur),y=+ym.slice(0,4),m=+ym.slice(5),n=dim(ym),f=wd(ym+'-01'),all=tasks(),o=month();
  const ds=Array.from({length:n},(_,i)=>`${ym}-${pad(i+1)}`);
  const L=nav(MN[m-1],y,'Previous month','Next month')+`<div class="grid">${DS.map(x=>`<b>${x}</b>`).join('')}${ds.map((s,i)=>{const t=tasksOn(s,all),k=t.filter(x=>isDone(x,s)).length,sk=stks('d-'+s)[0],e=evOn(s)[0],h=hol(s);
    return`<button class="cell ${h||wd(s)===6?'hol':''} ${s===today()?'now':''}" data-a="go" data-v="${s}" aria-label="${nice(s)}" ${s<MIN||s> MAX()?'disabled':''} style="${i?'':`grid-column:${f+1}`}"><em>${i+1}</em>${sk?st(sk.s):e?st(EVK[e.t]?.[1]||'i-flag'):''}<i>${esc(e?e.x:h).replace('Christmas','Christ\u00admas').replace('Independence','Inde\u00adpend\u00adence').replace('Assumption','Assump\u00adtion').replace('Pentecost','Pente\u00adcost').replace('Orthodox','Ortho\u00addox').replace('Saturday','Satur\u00adday')}</i>${t.length?`<span>${k}/${t.length}</span>`:''}</button>`}).join('')}</div>`;
  let b='';
  if(sub.month==='g')b=`<h2>Goals</h2>${list('goals',o.g||[],'New goal')}<section class="b"><h2>Notes for the month</h2>${area('mn',o.n,'Ideas, plans, things I want to remember',7)}</section>`;
  if(sub.month==='h'){const hb=habits();b=hb.length?hb.map(h=>`<section class="b"><div class="row" style="margin-bottom:8px"><h3>${esc(h.x)}</h3><span class="soft sm sp">${(n=>n+(n===1?' day':' days'))(ds.filter(s=>day(s).b?.[h.id]).length)}</span></div><div class="dots">${ds.map((s,i)=>`<button data-a="hab" data-v="${h.id}" data-d="${s}" aria-pressed="${!!day(s).b?.[h.id]}" aria-label="${esc(h.x)}, ${short(s)}">${i+1}</button>`).join('')}</div></section>`).join(''):`<p class="empty">First choose which habits you want to see here.</p>`;b+=`<button class="btn q" data-a="habits" style="margin-top:20px">Change habits</button>`}
  if(sub.month==='m')b=`<div class="moods">${DS.map(x=>`<b class="soft sm" style="text-align:center;font-weight:500">${x}</b>`).join('')}${ds.map((s,i)=>{const k=day(s).m;return`<button data-a="go" data-v="${s}" ${s<MIN||s> MAX()?'disabled':''} aria-label="${short(s)}${k?': '+MOOD[k-1][0]:''}" style="${i?'':`grid-column:${f+1};`}${k?`background:${MOOD[k-1][2]};color:#43291f`:''}">${i+1}${k?st(MOOD[k-1][1]):''}</button>`}).join('')}</div><div class="row wrap" style="margin-top:14px;gap:6px">${MOOD.map((x,i)=>`<span class="tag" style="background:${x[2]};color:#43291f">${x[0]} ${ds.filter(s=>day(s).m===i+1).length}</span>`).join('')}</div>`;
  if(sub.month==='f'){const l=(o.fin||[]).map((x,i)=>({...x,i})),inc=l.filter(x=>x.t==='i').reduce((a,x)=>a+x.a,0),ex=l.filter(x=>x.t!=='i').reduce((a,x)=>a+x.a,0),eu=v=>v.toLocaleString('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:v%1?2:0,maximumFractionDigits:2}),cs={};
    l.filter(x=>x.t!=='i').forEach(x=>cs[x.c]=(cs[x.c]||0)+x.a);
    b=`<div class="sum"><div><b>${eu(inc)}</b>in</div><div><b>${eu(ex)}</b>out</div><div><b>${eu(inc-ex)}</b>left</div></div>
    <form data-f="fin"><div class="two"><input id="fa" inputmode="decimal" placeholder="Amount €" aria-label="Amount in euros" autocomplete="off"><select id="fc" aria-label="Category">${['Fuel','Tolls','Service','Parking','Trips','Groceries','Bills','Going out','Gifts','Other'].map(x=>`<option>${x}</option>`).join('')}</select></div><input id="fx1" placeholder="What for? (optional)" aria-label="What for" maxlength="80" autocomplete="off" style="margin-top:8px"><div class="row" style="margin-top:8px"><button class="btn" value="e">Expense</button><button class="btn q" value="i">Income</button></div></form>
    ${Object.keys(cs).length?`<section class="b">${Object.entries(cs).sort((a,b)=>b[1]-a[1]).map(([c,v])=>`<div class="row sm" style="min-height:32px"><span style="width:34%">${esc(c)}</span><div class="bar" style="flex:1"><i style="width:${v/ex*100}%"></i></div><span>${eu(v)}</span></div>`).join('')}</section>`:''}
    <div class="list" style="margin-top:14px">${l.sort((a,b)=>b.d<a.d?-1:1).map(x=>`<div><span class="soft sm" style="width:64px;flex:none;white-space:nowrap">${short(x.d)}</span><span>${esc(x.x||(x.t==='i'?'Income':x.c))}</span><span class="sp">${x.t==='i'?'+':'−'}${eu(x.a)}</span><button class="x" data-a="fdel" data-v="${x.i}" aria-label="Delete">${ic('x')}</button></div>`).join('')}</div>`}
  return[L,`<div class="ban"><img src="${as(`m/${m}.webp`)}" alt="${MN[m-1]}"></div>`+seg('month',[['g','Goals'],['h','Habits'],['m','Mood'],['f','Money']])+b];
},
year(){
  const y=yOf(),c=a=>`<div class="year">${a.map(m=>`<div><h3><button data-a="gom" data-v="${y}-${pad(m)}">${MN[m-1]}</button></h3>${mini(y+'-'+pad(m),{mood:1})}</div>`).join('')}</div>`;
  return[nav(y,'Every day takes the colour of its mood','Previous year','Next year')+c([1,2,3,4,5,6]),
  `<div class="row wrap yrs">${years().map(x=>`<button class="btn ${x===y?'':'q'}" data-a="goy" data-v="${x}">${x}</button>`).join('')}<button class="btn l" data-a="addy">+ Add ${lastY()+1}</button>${lastY()>2027&&!busyY(lastY())?`<button class="btn l" data-a="dely">Remove ${lastY()}</button>`:''}</div>`+c([7,8,9,10,11,12])];
},
inner(){
  const y=yOf(),o=C.pages?.['in'+y]||{};
  return[`<div class="ex"><p>This calendar belongs to</p><input id="own" data-in="o" value="${esc(o.o)}" maxlength="60" placeholder="Write your name" aria-label="Name" autocomplete="off"><p class="yr">${y}</p></div>`,
  `<h1>The year I want</h1><p class="soft">For ${y}: wishes, plans, a promise to yourself.</p>${area('in-t',o.t,'Write here…',14)}`];
},
end(){
  const y=lastY(),o=C.pages?.['in'+y]||{};
  return[`<h1>Before I close ${y}</h1><p class="soft">What I keep, what I let go, what I’m thankful for.</p>${area('in-e',o.e,'Write here…',14)}`,
  `<div class="ex"><p>This is where the pages end</p><button class="btn" data-a="addy">Add ${y+1}</button><p class="sm">${y} stays exactly as it is. You can come back whenever you like.</p><button class="btn q" data-a="shutb">See the back cover</button></div>`];
},
pages(){
  const P={rep:['Repeating','Bills, tyres, car wash','i-again'],dates:['Dates','Birthdays, trips, service','i-cal'],jar:['The safe','Notes worth keeping','i-safe']};
  const L=`<h1 style="margin-bottom:18px">Pages</h1><div class="idx">${Object.entries(P).map(([k,p])=>`<button data-a="pg" data-v="${k}" aria-pressed="${pg===k}">${st(p[2])}<span><b>${p[0]}</b><small>${p[1]}</small></span></button>`).join('')}</div>${nar.matches?'':phones()}`;
  let b='';
  if(pg==='rep'){const r=tasks().filter(t=>t.r);b=`<p class="soft">They show up by themselves on the right days, so you never have to keep them in your head.</p><div class="chips" style="margin:14px 0">${[['Tyre pressure','m'],['Wash the car','m'],['Service','y'],['Car insurance','y'],['Road tax','y'],['KTEO inspection','y'],['Bills','m']].filter(x=>!r.some(t=>t.x===x[0])).map(x=>`<button data-a="newr" data-v="${x[0]}" data-r="${x[1]}">+ ${x[0]}</button>`).join('')}<button data-a="newr" data-v="" data-r="w">+ Something else</button></div><ul class="t">${r.map(t=>`<li data-id="${t.id}" data-d="${t.d}"><button class="tx" data-a="edit"><span>${esc(t.x)}</span><small>${RPT[t.r]}${t.r==='w'?`, ${DN[wd(t.d)]}`:t.r==='m'?`, on day ${D(t.d).getDate()}`:''}${t.h?` · ${t.h}`:''}${t.u?` · until ${short(t.u)}`:''}</small></button></li>`).join('')}</ul>`}
  if(pg==='dates'){const now=today()<yOf()+'-01-01'?'01-01':today().slice(5),k=e=>(e.md<now?'1':'0')+e.md;b=`<form data-f="event"><div class="two"><input id="ex" placeholder="Name or what it is" aria-label="Name" maxlength="60" autocomplete="off"><select id="et" aria-label="Type">${Object.entries(EVK).map(([v,x])=>`<option value="${v}">${x[0]}</option>`).join('')}</select></div><div class="row" style="margin-top:8px"><input id="ed" type="date" min="${yOf()}-01-01" max="${yOf()}-12-31" value="${today()>=yOf()+'-01-01'&&today()<=yOf()+'-12-31'?today():yOf()+'-01-01'}" aria-label="Date"><button class="btn">Add</button></div></form><div class="list" style="margin-top:16px">${evs().sort((a,b)=>k(a)<k(b)?-1:1).map(e=>`<div>${st(EVK[e.t]?.[1]||'i-flag').replace('<img','<img width="40" height="40" style="object-fit:contain"')}<span>${esc(e.x)}<br><small class="soft">${EVK[e.t]?.[0]}</small></span><button class="btn l sp" data-a="go" data-v="${yOf()}-${esc(e.md)}">${short(yOf()+'-'+e.md)}</button><button class="x" data-a="edel" data-v="${e.id}" aria-label="Delete ${esc(e.x)}">${ic('x')}</button></div>`).join('')||'<p class="empty">Add birthdays, celebrations or trips and they’ll show up on their day.</p>'}</div>`}
  if(pg==='jar')b=safePage();
  return[L,`<div class="row" id="pgtop" style="margin-bottom:12px">${st(P[pg][2]).replace('<img','<img width="60" height="60" style="object-fit:contain"')}<h1>${P[pg][0]}</h1></div>`+b+(nar.matches?phones():'')];
}};

const TABS={day:'Day',week:'Week',month:'Month',year:'Year',pages:'Pages'};
let lastKey='';
function look(){const q=C.pages?.pref||{};for(const k of PREF)if(LS.get(k)==null&&q[k]!=null)MEM[k]=q[k];const p=LS.get('look'),t=document.documentElement.dataset.theme,h=document.documentElement;h.dataset.look=p||t||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light');h.dataset.hand='didot';h.dataset.ui='didot'}
const fill=(p,h)=>`${h}<div class="lines" ${view==='day'&&p?'data-a="write"':''}></div>`;
function render(){
  const m=D(cur).getMonth(),y=yOf();
  document.body.classList.toggle('nar',innerWidth<980);document.body.classList.toggle('tiny',innerWidth<560);document.body.dataset.v=view;
  $('#bg').style.backgroundImage=LS.get('bg')==='plain'?'linear-gradient(160deg,#eaf4fd,#bcd7f0)':`url(${as(`bg/b${m+1}.webp`)})`;
  $('.brand').textContent=y;
  $('#tabs').innerHTML=Object.entries(TABS).map(([k,n])=>`<button data-a="view" data-v="${k}" ${view===k?'aria-current="page"':''}>${n}</button>`).join('');
  $('#months').innerHTML=MS.map((n,i)=>`<button data-a="gom" data-v="${y}-${pad(i+1)}" aria-label="${MN[i]}" style="--t:${TINT[i]}" ${i===m&&+cur.slice(0,4)===y&&/day|week|month/.test(view)?'aria-current="true"':''}>${n}</button>`).join('');
  tools();
  const key=skey()+JSON.stringify(sub),keep=key===lastKey,sc=[$('#L').scrollTop,$('#R').scrollTop,$('#book').scrollTop];
  const vals={};if(keep)document.querySelectorAll('#nt,#sp [id^="a-"],#fa,#fx1,#ex,#fc,#et,#ed').forEach(e=>vals[e.id]=e.value);
  const[a,b]=V[view]();
  $('#L .c').innerHTML=fill(0,a);$('#R .c').innerHTML=fill(1,b);
  $('#L').className='page pL'+(view==='inner'?' plate':'');$('#R').className='page pR'+(view==='end'?' plate':'');
  for(const i in vals){const e=document.getElementById(i);if(e)e.value=vals[i]}
  $('#book').classList.toggle('rf',view==='day');
  layers();stack();
  if(keep){$('#L').scrollTop=sc[0];$('#R').scrollTop=sc[1];$('#book').scrollTop=sc[2]}else{$('#L').scrollTop=$('#R').scrollTop=$('#book').scrollTop=0}
  lastKey=key;more();
}
const warn=()=>mode==='err'?'Something hasn’t been saved to your account yet. I’m keeping it here and trying again.':LSOK?'The calendar can’t see your account here. What you write stays on this device.':'Careful: nothing is saved in this view. Open the calendar in its own tab before you write.';
const diag=()=>`${window.claude?.use?'C':'-'}${db?'D':'-'}${LSOK?'S':'-'} ${why||mode}`;
function banner(){
  const w=$('#warn');if(mode==='solo'){const on=!(LSOK||idb)||soloErr||!LS.get('solo');w.hidden=!on;document.body.classList.toggle('warned',on);if(on)w.innerHTML=soloErr?'<span>The last thing you wrote wasn’t saved. The device is probably out of space. Save a backup now.</span><button data-a="backup">Backup</button>':LSOK||idb?`<span>What you write stays on this device only. Save a backup from the Menu now and then.</span><button data-a="solo">Got it</button>`:`<span>${warn()}</span>`;return}
  const on=/local|err|slow/.test(mode);w.hidden=!on;document.body.classList.toggle('warned',on);if(on)w.innerHTML=`<span>${warn()} <small>(${esc(diag())})</small></span><a href="${SELF}" target="_blank" rel="noopener">Open in a tab</a>`}
function tools(){
  const T=$('#tools');
  if(!T.firstChild)T.innerHTML=[['cover','book','Close','Close the calendar'],['find','find','','Search'],['stk','sheet','Stickers','Stickers'],['timer','watch','Timer','Timer'],['desk','down','Download','Download it to your computer'],['menu','menu','','Menu']].map(([a,i,n,l])=>`<button data-a="${a}" class="t-${a}" aria-label="${l}">${ic(i)}${n?`<span>${n}</span>`:''}</button>`).join('');
  const on=(a,v)=>{const b=T.querySelector('.t-'+a);if(b.getAttribute('aria-pressed')!==String(v))b.setAttribute('aria-pressed',v)};
  const dk=T.querySelector('.t-desk');dk.hidden=!deskOK();dk.title='Download it to your computer';
  on('stk',stk);on('timer',tm.run);
  const t=T.querySelector('.t-timer');t.id='tb';t.classList.toggle('run',tm.run);const x=tm.run?mmss():'Timer',e=t.lastChild;if(e.textContent!==x)e.textContent=x;
}
let tt;
function toast(msg,undo,ms){const t=$('#toast');t.textContent=msg;if(undo){const b=document.createElement('button');b.textContent='Undo';b.onclick=()=>{undo();t.className='';fxEnd();render()};t.append(b)}t.className='on';clearTimeout(tt);tt=setTimeout(()=>t.className='',ms||(undo?6500:3200))}
function dlg(h,c=''){const d=$('#dlg');d.className=c;d.innerHTML=h;if(!d.open)d.showModal()}
const shut=()=>$('#dlg').open&&$('#dlg').close();

const CAT={road:['On the road',12],bit:['Little things',8],card:['Postcards',8]};
const skey=()=>view==='day'?'d-'+cur:view==='week'?'w-'+mon(cur):view==='month'?'m-'+ymOf(cur):view==='year'?(yOf()===2027?'y':'y'+yOf()):view==='pages'?'p-'+pg:view+yOf();
const sdoc=k=>/^[dwm]-/.test(k)?'s-'+k.slice(2,9):'s-x';
const stks=k=>C[sdoc(k)]?.[k]||[];
const setStks=a=>put(sdoc(skey()),{[skey()]:a});
const stHTML=(k,i,ed)=>stks(k).filter(x=>x.p===i).map(x=>`<div class="sk${ed&&sel===x.i?' sel':''}" data-i="${esc(x.i)}" style="left:${x.x*100}%;top:${x.y*100}cqw;width:${x.w*100}%;--r:${+x.r}deg"><img src="st/${esc(x.s)}.webp" alt="Sticker" draggable="false">${ed&&sel===x.i?`<button class="hx" data-a="sdel" aria-label="Peel off">${ic('x')}</button><span class="hr" aria-hidden="true">${ic('turn')}</span><span class="hz" aria-hidden="true">${ic('size')}</span>`:''}</div>`).join('');
function layers(){const k=skey();['L','R'].forEach((p,i)=>$(`#${p} .layer`).innerHTML=stHTML(k,i,1))}
function tray(){
  document.body.classList.toggle('stk',stk);const t=$('#tray');t.hidden=!stk;if(!stk)return;
  t.innerHTML=`<div class="row"><div class="seg" style="flex:1">${Object.entries(CAT).map(([k,v])=>`<button data-a="cat" data-v="${k}" aria-pressed="${cat===k}">${v[0]}</button>`).join('')}</div><button class="btn" data-a="stk">Done</button></div><div class="strip">${Array.from({length:CAT[cat][1]},(_,i)=>`<button data-a="sadd" data-v="${cat}${i+1}" aria-label="Sticker ${i+1}">${st(cat+(i+1))}</button>`).join('')}</div><p class="sm soft">Tap one to stick it on. It has handles for resizing, rotating and peeling off.</p>`;
}
const upd=(i,f)=>{setStks(stks(skey()).map(x=>x.i===i?{...x,...f(x)}:x));layers()};
const pageAt=(x,y)=>['L','R'].findIndex(i=>{const r=$(`#${i} .in`).getBoundingClientRect();return x>=r.left&&x<=r.right&&y>=r.top&&y<=r.bottom});
document.addEventListener('pointerdown',e=>{
  const k=e.target.closest?.('.sk');
  if(k&&k.closest('#sp')&&!fx&&e.button===0){
    const id=k.dataset.i;if(e.target.closest('.hx'))return;
    e.preventDefault();document.activeElement?.blur?.();
    const x=stks(skey()).find(z=>z.i===id),r=k.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;
    drag={k:e.target.closest('.hz')?'z':e.target.closest('.hr')?'r':'s',id,x,v:{...x},cx,cy,dx:e.clientX-cx,dy:e.clientY-cy,d0:Math.hypot(e.clientX-cx,e.clientY-cy)||1,W:k.closest('.in').clientWidth,mv:0,sx:e.clientX,sy:e.clientY};
    if(sel!==id){sel=id;layers()}
    return;
  }
  if(sel&&!e.target.closest?.('#tray')){sel=null;layers()}
  const g=e.target.closest?.('.grab');
  if(g){e.preventDefault();const l=g.closest('li');l.classList.add('drag');drag={k:'t',li:l}}
});
let noClick=0;
document.addEventListener('pointermove',e=>{
  if(!drag)return;
  if(drag.k==='t'){
    const l=drag.li,o=document.elementsFromPoint(l.getBoundingClientRect().left+60,e.clientY).map(x=>x.closest('#tl>li')).find(x=>x&&x!==l);
    if(o){const r=o.getBoundingClientRect(),dn=l.compareDocumentPosition(o)&4;if(dn?e.clientY>r.top+r.height/2:e.clientY<r.top+r.height/2)dn?o.after(l):o.before(l)}return;
  }
  if(!drag.mv&&Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy)<3)return;drag.mv=1;
  const v=drag.v,el=document.querySelector(`#sp .sk[data-i="${drag.id}"]`);if(!el)return;
  if(drag.k==='z'){v.w=Math.min(.9,Math.max(.025,drag.x.w*Math.hypot(e.clientX-drag.cx,e.clientY-drag.cy)/drag.d0));el.style.width=v.w*100+'%'}
  else if(drag.k==='r'){let a=Math.atan2(e.clientY-drag.cy,e.clientX-drag.cx)*180/Math.PI+90;a=Math.round((a+360)%360);if(a<5||a>355)a=0;v.r=a;el.style.setProperty('--r',a+'deg')}
  else{
    const x=e.clientX-drag.dx,y=e.clientY-drag.dy,p=pageAt(x,y);if(p<0)return;
    const r=$(`#${p?'R':'L'} .in`).getBoundingClientRect();v.p=p;v.x=(x-r.left)/r.width;v.y=(y-r.top)/r.width;
    const ly=$(`#${p?'R':'L'} .layer`);if(el.parentNode!==ly)ly.append(el);el.style.left=v.x*100+'%';el.style.top=v.y*100+'cqw';
  }
});
function endDrag(){
  if(!drag)return;const d=drag;drag=null;
  if(d.k==='t'){d.li.classList.remove('drag');[...document.querySelectorAll('#tl>li')].forEach((l,i)=>{const o=i+1;if(getTask(l.dataset.id).o!==o)setTask(l.dataset.id,{o})});render()}
  else if(d.mv){noClick=Date.now()+60;const o=stks(skey());setStks([...o.filter(x=>x.i!==d.id),d.v]);layers()}
  if(stale){stale=false;render()}
}
document.addEventListener('pointerup',endDrag);document.addEventListener('pointercancel',endDrag);
document.addEventListener('wheel',e=>{const k=e.target.closest?.('.sk.sel');if(!k)return;e.preventDefault();upd(k.dataset.i,x=>({w:Math.min(.9,Math.max(.025,x.w*(e.deltaY<0?1.06:.94)))}))},{passive:false});

let ed=null;
function editor(id,s,pre){
  ed={id,s};const t=id?getTask(id):{x:'',d:s,...pre};
  dlg(`<h2>${id?'Task':'New task'}</h2><form data-f="edit"><label>What?<input id="ex1" value="${esc(t.x)}" maxlength="200" required autocomplete="off"></label><div class="two"><label>${t.r?'Starts':'Day'}<input id="ex2" type="date" min="${MIN}" max="${MAX()}" value="${esc(t.d)}" required></label><label>Time<input id="ex3" type="time" value="${esc(t.h||'')}"></label></div><label>Repeat<select id="ex4">${Object.entries(RPT).map(([k,n])=>`<option value="${k}" ${k===(t.r||'')?'selected':''}>${n}</option>`).join('')}</select></label><label>Note<textarea id="ex5" rows="3" maxlength="1000">${esc(t.n)}</textarea></label><div class="row wrap"><button class="btn">Save</button>${id&&!t.r?`<button type="button" class="btn q" data-a="tomo">Move to tomorrow</button>`:''}<button type="button" class="btn l" data-a="shut">Cancel</button>${id?(t.r?`<button type="button" class="btn l" data-a="skip">Skip this day</button><button type="button" class="btn l" data-a="stop">Stop from here on</button>`:`<button type="button" class="btn l sp" data-a="tdel">Delete</button>`):''}</div></form>`);
  if(!id&&!pre?.x)$('#ex1').focus();
}
function noteBig(s){
  const d=day(s),here=view==='day'&&s===cur;
  dlg(`<div class="big">${esc(noteOf(s))}</div><div class="nb"><button class="btn" data-a="fav" data-d="${s}">${d.fv?'Take it out of the safe':'Put it in the safe'}</button><button class="btn q" data-a="fold" data-d="${s}">${d.fv?'Close':'Fold it'}</button>${here&&d.nt!=='p'?`<button class="btn q" data-a="pin" data-d="${s}">Leave it on the page</button>`:''}</div>`,'note');
}
function noteOff(cls,then){const b=$('#dlg .big');if(!b||calm()){shut();then();return}b.classList.add(cls);$('#dlg .nb').style.visibility='hidden';setTimeout(()=>{shut();then()},cls==='tojar'?620:430)}
function habDlg(){const h=habits();dlg(`<h2>Habits</h2><div class="list">${h.map(x=>`<div>${st(x.s).replace('<img','<img width="36" height="36" style="object-fit:contain"')}<span>${esc(x.x)}</span><button class="x sp" data-a="hdel" data-v="${x.id}" aria-label="Delete ${esc(x.x)}">${ic('x')}</button></div>`).join('')}</div><form class="add" data-f="habit" style="display:flex"><input id="hx" placeholder="Your own habit" aria-label="Your own habit" maxlength="40" autocomplete="off"><button class="btn">Add</button></form><div class="chips" style="margin:14px 0">${HAB.filter(x=>!h.some(y=>y.x===x[0])).map(x=>`<button data-a="hadd" data-v="${x[0]}">+ ${x[0]}</button>`).join('')}</div><button class="btn q" data-a="shut">Done</button>`)}
const sg=(k,o,d,f)=>`<div class="mseg">${o.map(([v,n])=>`<button data-a="pref" data-k="${k}" data-v="${v}" aria-pressed="${(LS.get(k)||d)===v}" ${f?`style="font-family:var(--${f}-${v})"`:''}>${n}</button>`).join('')}</div>`;
function menu(){
  const it=(a,i,n,t)=>`<button class="mi" data-a="${a}">${st(i)}<span><b>${n}</b><small>${t}</small></span></button>`,y=$('#dlg .mb')?.scrollTop||0;
  dlg(`<div class="mh"><h2>Menu</h2><button class="ib" data-a="shut" aria-label="Close the menu">${ic('x')}</button></div><div class="mb">
  <h3>The book</h3><div class="ml">${it('shutf','i-cover','Close the calendar','Show only the cover')}${it('shutb','i-pages','Back cover','The other side')}${it('innr','i-book','Inside the cover','Your name and the year you want')}${it('yrs','i-cal','Years','See or add a year')}</div>
  <h3>Keep it</h3><div class="ml">${window.pwaItem?.(it)||deskItem(it)}${it('savep','i-camera','Save pages','PDF, JPG or PNG')}${it('backup','i-keep','Calendar backup','To keep safe or restore')}</div>
  <h3>Background</h3>${sg('bg',[['month','The month’s road'],['plain','Plain sky blue']],'month')}
  <h3>Light</h3>${sg('look',[['','Automatic'],['light','Day'],['dark','Night']],'')}
  <p class="soft sm" style="margin-top:18px">${mode==='ok'?'Everything is saved to your account automatically.':mode==='solo'&&(LSOK||idb)?`What you write stays on this device only. ${LS.get('bkat')?'Last full backup: '+short(LS.get('bkat'))+'.':'You haven’t saved a full backup yet.'} A backup also moves your writing to another device.`:warn()+` (${esc(diag())})`}</p>
  <p class="soft sm keys">On a computer: the arrow keys turn the page, T goes to today, N starts a new task.</p></div>`,'side');$('#dlg .mb').scrollTop=y;
}
const plain=s=>String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\u03c2/g,'\u03c3');
function find(q){
  const r=[],k=plain(q).trim();if(k.length<2)return'';
  const hit=(x,s,w,go)=>{if(plain(x).includes(k))r.push({x,s,w,go})};
  tasks().forEach(t=>hit(t.x+(t.n?' – '+t.n:''),t.d,'Task'));
  for(const m in C)if(m.startsWith('d-'))for(const s in C[m]){hit(C[m][s]?.n,s,'Note');hit(C[m][s]?.sg?.x,s,'Song');hit(C[m][s]?.ph?.x,s,'Photo');for(const h in C[m][s]?.h||{})hit(C[m][s].h[h],s,h+':00');if(C[m][s]?.op)hit(noteOf(s),s,'Daily note')}
  evs().forEach(e=>hit(e.x,yOf()+'-'+e.md,EVK[e.t]?.[0]));hit(C.pages?.tel?.n,'','My numbers','rep');
  for(const y of years()){const c=cal(y);for(const s in{...c.h,...c.x})hit(c.h[s]||c.x[s],s,'Holiday');for(const s in c.n)hit(c.n[s],s,'Name day')}
  return r.slice(0,40).map(x=>`<div><button class="tx" data-a="${x.go?'pg':'go'}" data-v="${esc(x.go||clamp(x.s))}"><span>${esc(x.x.length>140?x.x.slice(0,140)+'…':x.x)}</span><small>${esc(x.w)}${x.s?', '+short(x.s):''}</small></button></div>`).join('')||'<p class="empty">Nothing found.</p>';
}

const goDay=s=>{shut();go(()=>{cur=clamp(s);view='day'})};
const A={
  view(v){if(v!==view)go(()=>{view=v})},go(v){goDay(v)},gom(v){go(()=>{cur=clamp(v+'-01');view='month'})},goy(v){go(()=>{cur=v+'-01-01';view='year'})},today(){goDay(today())},step(v){step(+v)},
  dely(){const o=years(),y=lastY();go(()=>{setLst('years',o.filter(x=>x!==y));cur=lastY()+'-01-01'},-1);toast(`${y} was removed`,()=>setLst('years',o))},
  addy(){const y=lastY()+1;setLst('years',[...years(),y]);go(()=>{cur=y+'-01-01';view='year'},1);toast(`${y} was added to the book`)},yrs(){shut();go(()=>{view='year'})},
  innr(){shut();ret={view,cur};go(()=>{view='inner'},-1)},shutf(){shut();closeBook('front')},shutb(){shut();closeBook('back')},
  solo(){LS.set('solo',1);banner()},write(){$('#nt')?.focus()},pref(v,b){LS.set(b.dataset.k,v);put('pages',{pref:{[b.dataset.k]:v}});look();render();menu()},
  sub(v,b){sub[b.dataset.k]=v;render()},pg(v){shut();if(v===pg&&view==='pages')return;go(()=>{view='pages';pg=v});if(nar.matches)$('#pgtop').scrollIntoView()},
  tick(v,b){const l=b.closest('li'),id=l.dataset.id,s=l.dataset.d,t=getTask(id),k=!isDone(t,s);setTask(id,t.r?{dn:{[s]:k}}:{k});render()},
  star(v,b){const id=b.closest('li').dataset.id;setTask(id,{p:!getTask(id).p});render()},
  edit(v,b){const l=b.closest('[data-id]');editor(l.dataset.id,l.dataset.d)},new(v){editor(null,v)},
  newr(v,b){editor(null,clamp(today()),{x:v,r:b.dataset.r})},
  tdel(){const id=ed.id,t=getTask(id);setTask(id,null);shut();render();toast('Deleted',()=>setTask(id,t))},
  skip(){const{id,s}=ed;setTask(id,{sk:{[s]:true}});shut();render();toast('Removed from this day',()=>setTask(id,{sk:{[s]:false}}))},
  stop(){const{id,s}=ed,t=getTask(id);if(s<=t.d)setTask(id,null);else setTask(id,{u:plus(s,-1)});shut();render();toast('It won’t show up again',()=>setTask(id,{...t,u:t.u||null}))},
  tomo(){const{id}=ed,o=getTask(id).d;setTask(id,{d:clamp(plus(o<today()?today():o,1))});shut();render();toast('Moved to the next day',()=>setTask(id,{d:o}))},
  carry(){const s=cur,l=tasks().filter(t=>!t.r&&!t.k&&t.d<s);l.forEach(t=>setTask(t.id,{d:s}));render();toast('Moved to this day',()=>l.forEach(t=>setTask(t.id,{d:t.d})))},
  leave(){LS.set('leave',cur);render()},
  mood(v){setDay(cur,{m:day(cur).m===+v?0:+v});render()},
  hab(v,b){const s=b.dataset.d||cur;setDay(s,{b:{[v]:!day(s).b?.[v]}});render()},
  habits(){habDlg()},hadd(v){setLst('habits',[...habits(),{id:uid(),x:v,s:HAB.find(x=>x[0]===v)[1]}]);habDlg();render()},
  hdel(v){const o=habits();setLst('habits',o.filter(x=>x.id!==v));habDlg();render()},
  note(v,b){const s=b.dataset.d||cur;if(!day(s).op){setDay(s,{op:true});render()}noteBig(s)},
  fav(v,b){const s=b.dataset.d,on=!day(s).fv;setDay(s,{fv:on,nt:'f'});noteOff(on?'tojar':'fold',()=>{render();toast(on?'Locked in the safe':'Out of the safe',()=>setDay(s,{fv:!on}))})},
  fold(v,b){const s=b.dataset.d;if(view==='day'&&s===cur)setDay(s,{nt:'f'});noteOff('fold',render)},
  pin(v,b){setDay(b.dataset.d,{nt:'p'});shut();render()},
  ltick(v,b){const k=b.closest('[data-l]').dataset.l,i=+b.closest('[data-i]').dataset.i,[g,p]=L_(k);p(g().map((x,j)=>j===i?{...x,k:x.k?0:1}:x));render()},
  ldel(v,b){const[g,p]=L_(b.closest('[data-l]').dataset.l),o=g();p(o.filter((_,j)=>j!==+b.closest('[data-i]').dataset.i));render();toast('Deleted',()=>p(o))},
  ledit(v,b){const k=b.closest('[data-l]').dataset.l,i=+b.closest('[data-i]').dataset.i;ed={k,i};dlg(`<h2>Edit</h2><form data-f="ledit"><textarea id="le" rows="3" maxlength="300" aria-label="Text">${esc(L_(k)[0]()[i].x)}</textarea><div class="row"><button class="btn">Save</button><button type="button" class="btn l" data-a="shut">Cancel</button></div></form>`)},
  lsug(v,b){const[g,p]=L_(b.dataset.k);p([...g(),{x:v}]);render()},
  fdel(v){const o=month().fin;setMonth({fin:o.filter((_,i)=>i!==+v)});render();toast('Deleted',()=>setMonth({fin:o}))},
  edel(v){const o=C.events[v];put('events',{[v]:null});render();toast('Deleted',()=>put('events',{[v]:o}))},
  stk(){stk=!stk;sel=null;shut();tools();tray();layers()},cat(v){cat=v;tray()},
  sadd(v){
    const n=stks(skey());let p=nar.matches&&view==='day'?1:0;const el=nar.matches?$('#book'):$(p?'#R':'#L'),r=$(`#${p?'R':'L'} .in`).getBoundingClientRect(),q=el.getBoundingClientRect();
    let y=(q.top+q.height*.36-r.top)/r.width;if(nar.matches&&y>r.height/r.width){const p2=1-p,r2=$(`#${p2?'R':'L'} .in`).getBoundingClientRect();p=p2;y=Math.max(.1,(q.top+q.height*.36-r2.top)/r2.width)}
    sel=uid();setStks([...n,{i:sel,s:v,p,x:.5+(n.length%3-1)*.12,y,w:.2,r:[-6,4,0,7][n.length%4]}]);layers();tray()},
  sdel(){const o=stks(skey());setStks(o.filter(x=>x.i!==sel));sel=null;layers();tray();toast('Peeled off',()=>setStks(o))},
  find(){dlg(`<h2>Search</h2><input id="fq" type="search" placeholder="Task, note, holiday…" aria-label="Search" autocomplete="off"><div class="list" id="fr" style="margin-top:12px"></div><button class="btn q" data-a="shut" style="margin-top:14px">Close</button>`);$('#fq').focus()},
  menu(){menu()},shut(){shut()}
};
document.addEventListener('click',e=>{
  const d=$('#dlg');if(e.target===d&&(d.className==='note'||(d.className==='side'&&e.clientX<d.getBoundingClientRect().left))){shut();return}
  const b=e.target.closest?.('[data-a]');if(Date.now()<noClick&&!b?.closest('.sk')&&b?.dataset.a!=='sadd'){noClick=0;return}if(b&&!b.disabled)A[b.dataset.a]?.(b.dataset.v,b);
});
const F={
  task(){const i=$('#nt'),x=i.value.trim();if(!x)return;newTask({x,d:cur});i.value='';render();$('#nt').focus()},
  list(f){const k=f.dataset.k,i=f.querySelector('input'),x=i.value.trim();if(!x)return;const[g,p]=L_(k);p([...g(),{x}]);i.value='';render();document.getElementById('a-'+k).focus()},
  edit(){const x=$('#ex1').value.trim(),dd=$('#ex2').value;if(!x||!dd)return;const p={x,d:clamp(dd),h:$('#ex3').value,r:$('#ex4').value,n:$('#ex5').value.trim()};
    if(ed.id){const t=getTask(ed.id);if(p.r&&!t.r&&t.k)p.dn={[t.d]:true};if(!p.r&&t.r)p.k=isDone(t,ed.s);setTask(ed.id,p)}else{newTask(p);toast(`Added to ${short(p.d)}`)}shut();render()},
  ledit(){const x=$('#le').value.trim(),[g,p]=L_(ed.k);if(x)p(g().map((y,j)=>j===ed.i?{...y,x}:y));shut();render()},
  habit(){const x=$('#hx').value.trim();if(!x)return;setLst('habits',[...habits(),{id:uid(),x,s:'i-key'}]);habDlg();render();$('#hx').focus()},
  fin(f,sb){const a=parseFloat((v=>/,\d{1,2}$/.test(v)?v.replace(/\./g,'').replace(',','.'):v.replace(/,/g,''))($('#fa').value.replace(/[\s€$£]/g,'')));if(!(a>0)){toast('Enter an amount, e.g. 12.50');return}const s=ymOf(today())===ymOf(cur)?today():cur;setMonth({fin:[...(month().fin||[]),{d:s,x:$('#fx1').value.trim(),a:Math.round(a*100)/100,c:$('#fc').value,t:sb?.value||'e'}]});$('#fa').value=$('#fx1').value='';render()},
  event(){const x=$('#ex').value.trim(),d=$('#ed').value;if(!x||!d){toast('It needs a name and a date');return}put('events',{[uid()]:{x,md:d.slice(5),t:$('#et').value}});$('#ex').value='';render()}
};
document.addEventListener('submit',e=>e.preventDefault());
document.addEventListener('click',e=>{const b=e.target.closest?.('form[data-f] button:not([type=button])');if(!b||Date.now()<noClick)return;e.preventDefault();F[b.form.dataset.f]?.(b.form,b)});
document.addEventListener('keydown',e=>{const t=e.target;if(e.key!=='Enter'||e.isComposing||t.tagName!=='INPUT'||!t.form?.dataset.f)return;e.preventDefault();F[t.form.dataset.f]?.(t.form,t.form.querySelector('button:not([type=button])'))});
document.addEventListener('input',e=>{
  const t=e.target,v=t.value;
  if(t.dataset.h)setDay(cur,{h:{[t.dataset.h]:v}});
  else if(t.dataset.ml)setWeek({ml:{[t.dataset.ml]:v}});
  else if(t.dataset.in)put('pages',{['in'+yOf()]:{o:v}});
  else if(t.id==='fq')$('#fr').innerHTML=find(v);
  else if(t.dataset.s){const k=t.dataset.s;if(k==='note')setDay(cur,{n:v});else if(k==='tel')put('pages',{tel:{n:v}});else if(k==='wf')setWeek({f:v});else if(k==='mn')setMonth({n:v});else if(k.startsWith('in-'))put('pages',{['in'+(view==='end'?lastY():yOf())]:{[k.slice(3)]:v}});else if(k.startsWith('wr-'))setWeek({rv:{[k.slice(3)]:v}})}
});
document.addEventListener('change',async e=>{
  if(e.target.id!=='rf'||!e.target.files[0])return;
  try{const j=JSON.parse(await e.target.files[0].text());if(!(j.app==='doukas-2027')||!obj(j.docs)||Object.values(j.docs).some(x=>!obj(x)))throw 0;ed={docs:j.docs};
    dlg(`<h2>Restore?</h2><p>What’s in the backup will replace what’s here now. Anything you added after it stays.</p><div class="row" style="margin-top:16px"><button class="btn" data-a="restore">Restore</button><button class="btn l" data-a="shut">Cancel</button></div>`)
  }catch{toast('This file isn’t a backup of this calendar')}
});
