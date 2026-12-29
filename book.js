/* The book: page turning, dragging, covers, page stack */
let fx=null,closed='front',ready1=false;
const PG=['rep','dates','jar'],RANK={inner:-1,day:0,week:1,month:2,year:3,pages:4,end:9};
const calm=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
const wide=()=>innerWidth>=980;

function copy(el){
  const n=el.cloneNode(true),a=el.querySelectorAll('input,textarea,select'),b=n.querySelectorAll('input,textarea,select');
  a.forEach((x,i)=>{if(x.tagName==='TEXTAREA')b[i].textContent=x.value;else if(x.tagName==='SELECT')[...b[i].options].forEach((o,j)=>o.toggleAttribute('selected',j===x.selectedIndex));else b[i].setAttribute('value',x.value)});
  n.querySelectorAll('[id]').forEach(x=>x.removeAttribute('id'));n.removeAttribute('id');n.inert=true;return n;
}
const snap=()=>wide()?{L:{n:copy($('#L .in')),y:$('#L').scrollTop,c:$('#L').className},R:{n:copy($('#R .in')),y:$('#R').scrollTop,c:$('#R').className}}:{L:null,R:{n:copy($('#sp')),y:$('#book').scrollTop,c:'page solo '+($('#book').classList.contains('rf')?'rf':'')}};
const cov=w=>({n:copy($(w==='back'?'#covB .face':'#covF .face')),y:0,c:'cv'});
function face(s,W,H){const d=document.createElement('div');d.className='pg '+(s?s.c:'page blank');d.style.cssText=`width:${W}px;height:${H}px`;if(s){const n=s.n.cloneNode(true);n.style.cssText=`width:${W}px;min-height:${H}px;transform:translateY(${-s.y}px)`;d.append(n)}return d}

function leaf(front,back,W,H,N){
  const w=W/N,ss=[];let host=document.createElement('div');host.className='leaf';const root=host;
  for(let i=0;i<N;i++){
    const s=document.createElement('div');s.className='s';s.style.cssText=`left:${i?w:0}px;width:${w}px;height:${H}px`;
    [[front,-i*w,0],[back,-(W-(i+1)*w),1]].forEach(([p,x,b])=>{const f=document.createElement('div');f.className='f'+(b?' b':'');f.style.cssText=`width:${w+1.1}px;height:${H}px${b?';left:-.4px':''}`;const q=face(p,W,H);q.style.left=x+'px';const sh=document.createElement('i');sh.className='sh';f.append(q,sh);s.append(f)});
    host.append(s);host=s;ss.push(s);
  }
  return{root,ss};
}
function begin(low,high){
  fxEnd();
  const o=$('#fx');o.hidden=false;const W=o.clientWidth/(wide()?2:1),H=o.clientHeight,N=wide()?9:6,X=wide()?W:0;
  const put1=(s,x)=>{const d=face(s,W,H);d.style.left=x+'px';d.classList.add('st');o.append(d)};
  if(wide()&&low.L)put1(low.L,0);if(high.R)put1(high.R,X);
  const l=leaf(low.R,high.L,W,H,N);l.root.style.left=X+'px';o.append(l.root);o.hidden=false;
  fx={ss:l.ss,N,W,p:0};
}
function at(p){
  if(!fx)return;fx.p=p;const b=Math.sin(Math.PI*p),B=(wide()?62:46)*b,base=Math.min(0,-180*p+B/2),d=-B/(fx.N-1);
  fx.ss.forEach((s,i)=>{s.style.transform=`rotateY(${i?d:base}deg)`;const a=Math.abs(Math.sin((base+d*i)*Math.PI/180));s.style.setProperty('--k',(a*.15+b*.03).toFixed(3))});
}
function run(to,ms){return new Promise(ok=>{const me=fx,a=fx.p,t0=performance.now();me.done=ok;const f=t=>{if(fx!==me)return ok(false);const q=Math.min(1,Math.max(0,(t-t0)/ms)),e=q<.5?2*q*q:1-(2-2*q)**2/2;at(a+(to-a)*e);if(q<1)me.r=requestAnimationFrame(f);else{fxEnd();ok(true)}};me.r=requestAnimationFrame(f)})}
function fxEnd(){if(!fx)return;cancelAnimationFrame(fx.r);const d=fx.done;fx=null;const o=$('#fx');o.hidden=true;o.replaceChildren();document.body.classList.remove('half','halfr');d?.(false);if(stale&&!typing()){stale=false;render()}}

const key0=()=>JSON.stringify([view,cur,pg]);
function dirOf(a){if(a.view!==view)return RANK[view]>=RANK[a.view]?1:-1;if(view==='pages')return PG.indexOf(pg)>=PG.indexOf(a.pg)?1:-1;return cur>=a.cur?1:-1}
function go(mut,dir){
  fxEnd();if(closed){mut();render();return}
  const a={view,cur,pg},k=skey()+view,can=!calm()&&!document.hidden,S=can&&snap();mut();sel=null;
  if(skey()+view===k||!can){render();return}
  render();const T=snap(),f=(dir||dirOf(a))>0;
  begin(f?S:T,f?T:S);at(f?0:1);run(f?1:0,wide()?820:620);
}
function next(n){
  const edge=v=>()=>{ret={view,cur,pg};view=v};
  if(view==='inner')return n<0?null:()=>{const r=ret&&ret.view!=='end'?ret:{view:'day',cur:clamp(today())};ret=null;view=r.view;cur=r.cur};
  if(view==='end')return n>0?null:()=>{const r=ret&&ret.view!=='inner'?ret:{view:'day',cur:MAX()};ret=null;view=r.view;cur=r.cur};
  let c;
  if(view==='day')c=plus(cur,n);
  else if(view==='week')c=plus(mon(cur),7*n);
  else if(view==='month'){const y=addM(ymOf(cur),n);return y<'2026-12'?edge('inner'):y>lastY()+'-12'?edge('end'):()=>{cur=clamp(y+'-01')}}
  else if(view==='year'){const y=yOf()+n;return years().includes(y)?()=>{cur=y+'-01-01'}:edge(n<0?'inner':'end')}
  else{const i=PG.indexOf(pg)+n;return PG[i]?()=>{pg=PG[i]}:edge(n<0?'inner':'end')}
  return c<MIN?edge('inner'):c>MAX()?edge('end'):()=>{cur=c};
}
function step(n){if(closed){openBook();return}const m=next(n);if(m)go(m,n);else closeBook(n<0?'front':'back')}

function covers(){
  const y=yOf();
  $('#covF').innerHTML=`<button class="face ${y===2027?'y27':'yy'}" data-a="open" aria-label="${y} cover. Tap to open">${y===2027?'':`<b>${y}</b>`}<span>${ready1?'Tap to open':'Opening…'}</span></button>`;
  $('#covB').innerHTML=`<button class="face bk" data-a="open" aria-label="Back cover. Tap to open"></button>`;
}
function shape(){const b=document.body;b.classList.toggle('shut',!!closed);b.dataset.shut=closed||''}
async function openBook(){
  if(!ready1||!closed||fx)return;const w=closed;render();covers();
  if(calm()){closed=null;shape();return}
  const T=snap(),c=cov(w),f=w==='front';begin(f?{L:null,R:c}:T,f?T:{L:c,R:null});at(f?0:1);
  document.body.classList.add(f?'half':'halfr');closed=null;shape();await run(f?1:0,1150);more();
}
async function closeBook(w){
  if(closed||!ready1)return;fxEnd();sel=null;stk=false;tray();if(!$('#timer').hidden)A.timer();render();covers();
  if(!calm()){const S=snap(),c=cov(w),f=w==='front';begin(f?{L:null,R:c}:S,f?S:{L:c,R:null});at(f?1:0);document.body.classList.add(f?'half':'halfr');document.body.classList.add('shut');document.body.dataset.shut=w;closed=w;await run(f?0:1,1050)}
  closed=w;shape();
}
Object.assign(A,{open(){openBook()},cover(){closeBook('front')}});

function stack(){
  const y=yOf(),d=(D(cur)-D(y+'-01-01'))/864e5/365,f=view==='inner'?0:view==='end'?1:view==='pages'?.97:Math.min(1,Math.max(0,d));
  const sh=(n,s)=>{const a=[];for(let i=1;i<=n;i++)a.push(`${s*i*1.25}px ${i*.95}px 0 ${i%2?'var(--e1)':'var(--e2)'}`);a.push(`${s*n}px ${n+10}px 24px var(--shade)`);return a.join(',')};
  const l=2+Math.round(f*11),r=2+Math.round((1-f)*11);
  $('#L').style.boxShadow=sh(l,-1);$('#R').style.boxShadow=sh(r,1);$('#wrap').style.setProperty('--re',r*1.25+'px');$('#wrap').style.setProperty('--le',l*1.25+'px');
}
function more(){for(const p of['L','R']){const e=$('#'+p),on=wide()&&!closed&&e.scrollHeight-e.clientHeight-e.scrollTop>24;$('#m'+p).hidden=!on}}
$('#L').addEventListener('scroll',more,{passive:true});$('#R').addEventListener('scroll',more,{passive:true});

let tp=null;
document.addEventListener('pointerdown',e=>{
  tp=null;if(e.button||closed||fx||drag||!e.target.closest('#wrap')||e.target.closest('input,textarea,select,.grab,.seg,.sk,#months')||$('#dlg').open)return;
  tp={x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId};
});
document.addEventListener('pointermove',e=>{
  if(!tp||e.pointerId!==tp.id)return;const dx=e.clientX-tp.x,dy=e.clientY-tp.y;
  if(!tp.go){
    if(Math.abs(dy)>14&&Math.abs(dy)>Math.abs(dx)){tp=null;return}
    if(Math.abs(dx)<12)return;
    const n=dx<0?1:-1,m=next(n);noClick=Date.now()+600;if(!m||calm()){tp=null;step(n);return}
    const a={view,cur,pg,ret},S=snap();m();sel=null;render();const T=snap();begin(n>0?S:T,n>0?T:S);at(n>0?0:1);
    Object.assign(tp,{go:1,n,a,W:fx.W,fx});document.body.classList.add('turn');
  }
  if(fx!==tp.fx){tp=null;document.body.classList.remove('turn');return}
  const r=Math.min(1,Math.max(0,tp.n*-(dx)/(tp.W*(wide()?1.7:1.05)))),p=Math.acos(1-2*r)/Math.PI;tp.p=p;at(tp.n>0?p:1-p);
  tp.v=(e.clientX-(tp.lx??e.clientX))/Math.max(1,e.timeStamp-(tp.lt??e.timeStamp));tp.lx=e.clientX;tp.lt=e.timeStamp;
});
const letGo=e=>{
  if(!tp)return;const t=tp;tp=null;document.body.classList.remove('turn');if(!t.go||fx!==t.fx)return;noClick=Date.now()+60;if(e.timeStamp-t.lt>90)t.v=0;
  const ok=e.type!=='pointercancel'&&(t.p>.36||t.v*-t.n>.45),end=ok?1:0;
  run(t.n>0?end:1-end,240+420*Math.abs(end-t.p)).then(()=>{if(!ok&&key0()!==JSON.stringify([t.a.view,t.a.cur,t.a.pg])){({view,cur,pg,ret}=t.a);render()}});
};
document.addEventListener('pointerup',letGo);document.addEventListener('pointercancel',letGo);
document.addEventListener('dragstart',e=>{if(e.target.closest?.('#wrap'))e.preventDefault()});

document.addEventListener('keydown',e=>{
  if(closed){if(/^(ArrowRight|ArrowLeft)$/.test(e.key))openBook();return}
  if(e.key==='Escape'&&!$('#timer').hidden){A.timer();return}
  if($('#dlg').open||!$('#timer').hidden||/INPUT|TEXTAREA|SELECT/.test(e.target.tagName)||e.ctrlKey||e.metaKey||e.altKey)return;
  if(sel&&/^(Delete|Backspace)$/.test(e.key)){A.sdel();return}
  if(e.key==='ArrowLeft')step(-1);else if(e.key==='ArrowRight')step(1);
  else if(e.code==='KeyT'||/^t$/i.test(e.key))goDay(today());
  else if(e.code==='KeyN'||/^n$/i.test(e.key)){e.preventDefault();sub.day='l';if(view!=='day')view='day';render();$('#nt').focus()}
  else if(e.key==='/'){e.preventDefault();A.find()}
  else if(e.key==='Escape'){if(sel){sel=null;layers()}else if(stk)A.stk()}
});

let auto=false;
function ready(){if(ready1)return;ready1=true;render();covers();banner();if(auto){closed=null;shape()}}
let seen=today(),rz;
addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(()=>{if(typing()){more();return}fxEnd();render()},150)});
new MutationObserver(look).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
matchMedia('(prefers-color-scheme:dark)').addEventListener('change',look);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today()!==seen){if(cur===clamp(seen))cur=clamp(today());seen=today();remote()}if(document.hidden){Object.keys(pend).forEach(flush);cache()}});
const start=s=>{if(s?.view&&V[s.view]){({view,cur,sub,pg}=s);if(!PG.includes(pg))pg='rep';auto=!s.closed}look();render();covers();shape();connect()};
const hot=window.claude?.hot;hot?.snapshot?.(()=>({view,cur,sub,pg,closed}));
hot?.ready?hot.ready(start):start(hot?.data);
