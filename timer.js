/* Focus timer: the blue car on its oval road */
const TS=()=>({f:25,b:5,af:'road',ab:'forest',sf:'music',vol:.5,auto:false,...(C.pages?.tm||{})}),setTS=p=>put('pages',{tm:p});
const ICO={"road":"<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M8 3h8l5 18H3Z\" fill=\"#4a6d95\" stroke=\"#a9cdf2\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M12 5v3m0 3v3.500m0 3.500v3\" stroke=\"#fff\" stroke-width=\"1.600\" stroke-linecap=\"round\"/></svg>","chimes": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 18V5l12-3v13M9 18a3 3 0 1 1-3-3c1 0 2 .3 3 1M21 15a3 3 0 1 1-3-3c1 0 2 .3 3 1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "rain": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M6 14a4 4 0 1 1 1-8 5 5 0 0 1 9-1 4.5 4.5 0 1 1 2 9Z\" fill=\"#c9d8db\" stroke=\"#73898f\" stroke-width=\"1.3\"/><path d=\"m7 17-2 4m7-4-2 4m7-4-2 4\" stroke=\"#7faab6\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>", "forest": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M2 18 7 11H4l4-6H6l4-5 4 5h-2l4 6h-3l5 7H2Z\" fill=\"#a4b78b\" stroke=\"#71865e\" stroke-width=\"1.1\"/><path d=\"m13 19 4-6h-2l4-6 4 6h-2l3 6Z\" fill=\"#c1cba5\" stroke=\"#71865e\" stroke-width=\"1.1\"/><path d=\"M10 18v4m9-3v3\" stroke=\"#9a7956\" stroke-width=\"1.8\"/></svg>", "stream": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 8c3-4 5 4 9 0s6 4 9 0M3 13c3-4 5 4 9 0s6 4 9 0M3 18c3-4 5 4 9 0s6 4 9 0\" fill=\"none\" stroke=\"#7ca6b1\" stroke-width=\"1.8\" stroke-linecap=\"round\"/></svg>", "sea": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 15c4 0 4-9 10-10 4-1 7 2 6 5-2-2-5-1-5 2 0 3 4 4 7 3v5H3Z\" fill=\"#b9d8da\" stroke=\"#729ba3\" stroke-width=\"1.2\" stroke-linejoin=\"round\"/><path d=\"M2 19q3-3 6 0t6 0 7 0\" fill=\"none\" stroke=\"#729ba3\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><path d=\"M14 4q2-1 4 1\" stroke=\"#fff8ec\" stroke-width=\"1.3\" fill=\"none\" stroke-linecap=\"round\"/></svg>", "off": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 9h4l5-4v14l-5-4H3Z\" fill=\"#d5baa2\" stroke=\"#9a7956\" stroke-width=\"1.4\" stroke-linejoin=\"round\"/><path d=\"m16 9 6 6m0-6-6 6\" stroke=\"#9a7956\" stroke-width=\"1.6\" stroke-linecap=\"round\"/></svg>", "music": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 18V5l12-3v13M9 18a3 3 0 1 1-3-3c1 0 2 .3 3 1M21 15a3 3 0 1 1-3-3c1 0 2 .3 3 1\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"1.7\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>", "leaf": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 4h14M7 4v9M12 4v13M17 4v7\" fill=\"none\" stroke=\"#a77b38\" stroke-width=\"1.6\" stroke-linecap=\"round\"/><path d=\"M6 13h2v5H6zM11 17h2v4h-2zM16 11h2v5h-2z\" fill=\"#f2d89e\" stroke=\"#a77b38\" stroke-width=\"1.1\"/></svg>", "drops": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M9 4c4 6 5 8 5 10a5 5 0 0 1-10 0c0-2 1-4 5-10ZM18 11c2 3 2.5 4 2.5 5.5a2.5 2.5 0 0 1-5 0c0-1.5.5-2.5 2.5-5.5Z\" fill=\"#c9dfe3\" stroke=\"#729ba3\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/></svg>", "birds": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M3 13c3 5 11 6 14 0 1-2 1-4 4-5l-3-1c-2-3-7-2-7 2-2 3-5 4-8 4Z\" fill=\"#c1cba5\" stroke=\"#71865e\" stroke-width=\"1.3\" stroke-linejoin=\"round\"/><path d=\"M10 17l-1 4M13 17l1 4\" stroke=\"#9a7956\" stroke-width=\"1.4\" stroke-linecap=\"round\"/><circle cx=\"16\" cy=\"8.5\" r=\".9\" fill=\"#71452f\"/></svg>", "bell": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M5 17h14l-2-3V9a5 5 0 0 0-10 0v5Zm5 3a2 2 0 0 0 4 0M12 2v2\" fill=\"#f2d89e\" stroke=\"#a77b38\" stroke-width=\"1.4\" stroke-linecap=\"round\" stroke-linejoin=\"round\"/></svg>"};
const AMB={road:"Quiet drive",rain:"Rain on the roof",sea:"Sea by the road",forest:"Quiet forest",stream:"Stream",chimes:"Musical chimes",off:"Silence"},FIN={music:'Music box',leaf:'Wind chimes',rain:'Raindrops',trees:'Birdsong',bell:'Bell',off:'Silence'},FI={rain:'drops',trees:'birds'};
let tm={mode:'f',min:25,left:1500,run:false,end:0,done:false},ac=null,ti,raf=0,trying=0;
const secs=()=>Math.ceil(tm.left-.001),mmss=()=>`${Math.floor(secs()/60)}:${pad(secs()%60)}`;
function audio(){try{ac=ac||new(window.AudioContext||window.webkitAudioContext)();ac.resume()}catch{}return ac}
function chime(k,brk){
  if(k==='off')return;const a=audio();if(!a)return;
  const t0=a.currentTime+.05,out=a.createGain(),dl=a.createDelay(1),fb=a.createGain(),lp=a.createBiquadFilter();
  out.gain.value=TS().vol*1.3;dl.delayTime.value=.27;fb.gain.value=.33;lp.type='lowpass';lp.frequency.value=2600;
  out.connect(a.destination);out.connect(dl);dl.connect(lp);lp.connect(fb);fb.connect(dl);lp.connect(a.destination);
  const tone=(f,t,d,v,type='sine',to)=>{const o=a.createOscillator(),g=a.createGain();o.type=type;o.frequency.setValueAtTime(f,t0+t);if(to)o.frequency.exponentialRampToValueAtTime(to,t0+t+d*.6);g.gain.setValueAtTime(.0001,t0+t);g.gain.exponentialRampToValueAtTime(v,t0+t+.012);g.gain.exponentialRampToValueAtTime(.0001,t0+t+d);o.connect(g).connect(out);o.start(t0+t);o.stop(t0+t+d+.05)};
  const S=[523.25,587.33,659.25,783.99,880,1046.5,1174.66,1318.5,1568];
  if(k==='music'){const m=brk?[0,2,3,5,3,5,7]:[7,5,3,4,3,2,3,0];m.forEach((n,i)=>{const t=i*.34+(i===m.length-1?.12:0);tone(S[n],t,1.9,.2);tone(S[n]*2,t,1,.07);tone(S[n]*4.02,t,.35,.03)});[0,.68*2].forEach((t,i)=>tone([261.6,196][i],t,2.6,.1,'triangle'))}
  if(k==='leaf'){let t=0;(brk?[2,4,5,7,8,6,7]:[8,6,7,4,5,2,3,0]).forEach((n,i)=>{t+=.16+(i*7%4)*.09;const f=S[n]*1.5;tone(f,t,3,.1);tone(f*2.76,t,1.4,.035);tone(f*5.4,t,.5,.012)})}
  if(k==='rain'){const n=a.sampleRate*5,b=a.createBuffer(1,n,a.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;const s=a.createBufferSource(),f=a.createBiquadFilter(),g=a.createGain();s.buffer=b;f.type='bandpass';f.frequency.value=1500;f.Q.value=.4;g.gain.setValueAtTime(.0001,t0);g.gain.linearRampToValueAtTime(.055,t0+1);g.gain.linearRampToValueAtTime(.0001,t0+5);s.connect(f).connect(g).connect(out);s.start(t0);(brk?[0,2,3,5,7,5,8]:[7,4,5,2,3,0,2,0]).forEach((n,i)=>tone(S[n]*.96,.35+i*.42+(i%3)*.07,.5,.2,'sine',S[n]*1.35))}
  if(k==='trees'){[[0,2400],[.18,2900],[.34,2600],[1.25,3300],[1.4,3000],[1.55,3400],[1.7,3100],[2.7,2500],[2.9,3050],[3.1,2700]].forEach(([t,f],i)=>tone(f,t,.14,.09,'sine',f*(i%2?.78:1.28)));(brk?[0,3,5]:[5,3,0]).forEach((n,i)=>{tone(S[n],.5+i*.95,1.7,.13);tone(S[n]*2,.5+i*.95,.8,.02)})}
  if(k==='bell'){(brk?[392,523.25]:[523.25,392]).forEach((f,i)=>[[.5,.1,4],[1,.2,3.6],[1.19,.09,2.4],[1.5,.07,2],[2,.09,1.7],[2.74,.04,1]].forEach(([r,v,d])=>tone(f*r,i*1.25,d,v)))}
}

let am=null;
function hush(){if(!am)return;const o=am;am=null;clearInterval(o.iv);o.g.gain.setTargetAtTime(.0001,ac.currentTime,.25);setTimeout(()=>{o.n.forEach(x=>{try{x.stop()}catch{}});o.g.disconnect()},1500)}
function ambient(k){
  hush();if(k==='off')return;const a=audio();if(!a)return;
  const g=a.createGain(),n=[],o={g,n,iv:0};g.gain.setValueAtTime(.0001,a.currentTime);g.gain.setTargetAtTime(TS().vol,a.currentTime,.7);g.connect(a.destination);am=o;
  const noise=(f,v,q=.3,type='lowpass',pan=0)=>{const L=a.sampleRate*6,b=a.createBuffer(1,L,a.sampleRate),d=b.getChannelData(0);let l=0;for(let i=0;i<L;i++){const r=Math.random()*2-1;l=(l+.05*r)/1.05;d[i]=r*.35+l*2.4}
    for(let i=0;i<4000;i++){const t=i/4000;d[i]=d[i]*t+d[L-4000+i]*(1-t)}const s=a.createBufferSource(),F=a.createBiquadFilter(),G=a.createGain();s.buffer=b;s.loop=true;s.loopEnd=(L-4000)/a.sampleRate;F.type=type;F.frequency.value=f;F.Q.value=q;G.gain.value=v;s.connect(F).connect(G);if(a.createStereoPanner){const p=a.createStereoPanner();p.pan.value=pan;G.connect(p).connect(g)}else G.connect(g);s.start();n.push(s);return{G,F}};
  const lfo=(p,f,d)=>{const l=a.createOscillator(),x=a.createGain();l.frequency.value=f;x.gain.value=d;l.connect(x).connect(p);l.start();n.push(l)};
  const tone=(f,t,d,v,to)=>{const x=a.createOscillator(),e=a.createGain();x.frequency.setValueAtTime(f,t);if(to)x.frequency.exponentialRampToValueAtTime(to,t+d*.6);e.gain.setValueAtTime(.0001,t);e.gain.exponentialRampToValueAtTime(v,t+.03);e.gain.exponentialRampToValueAtTime(.0001,t+d);x.connect(e).connect(g);x.start(t);x.stop(t+d+.05)};
  const every=(ms,f)=>{const w=()=>{if(am===o&&a.state==='running')f(a.currentTime+.06)};w();o.iv=setInterval(w,ms)};
  if(k==='road'){const s=noise(170,.34,.3),z=noise(620,.05,.4,'bandpass');lfo(s.G.gain,.09,.07);lfo(z.G.gain,.05,.02);lfo(s.F.frequency,.13,26);every(6200,t=>{[0,.13].forEach(d=>tone(62,t+1+d+Math.random()*.02,.16,.05,44))})}
  if(k==='chimes'){const ch=[[261.63,329.63,392,523.25],[220,261.63,329.63,440],[174.61,261.63,349.23,440],[196,293.66,392,493.88]];let i=0;every(4400,t=>ch[i++%4].forEach((f,j)=>{tone(f,t+j*.7,2.6,.13);tone(f*2,t+j*.7,1.4,.025)}))}
  if(k==='rain'){noise(2600,.16,.2,'lowpass',-.4);noise(5200,.05,.4,'bandpass',.4);every(700,t=>{for(let i=0;i<3;i++)tone(900+Math.random()*1300,t+Math.random()*.65,.09,.012,700)})}
  if(k==='stream'){const s=noise(900,.2,.5,'bandpass',-.3),z=noise(1900,.09,.8,'bandpass',.3);lfo(s.G.gain,.6,.06);lfo(z.F.frequency,.37,420);every(420,t=>tone(480+Math.random()*620,t+Math.random()*.4,.1,.022,900+Math.random()*500))}
  if(k==='sea'){const s=noise(520,.24,.2),z=noise(2300,.035,.3,'bandpass');lfo(s.G.gain,.11,.17);lfo(z.G.gain,.11,.032)}
  if(k==='forest'){const s=noise(420,.12,.2);lfo(s.G.gain,.07,.05);every(3400,t=>{const b=1700+Math.random()*1500,c=2+Math.floor(Math.random()*3);for(let i=0;i<c;i++)tone(b+i*130,t+i*.17,.14,.035,b*1.35);if(Math.random()<.4)tone(b*.62,t+1.7,.3,.02,b*.55)})}
}
const CAR=.5,N52=52;let RT=null;
const stat=()=>{const d=C.pages?.tst;return d&&d.d===today()?{l:d.l||0,s:d.s||0}:{l:0,s:0}};
const bank=lap=>{const w=tm.mode==='f'&&tm.from!=null?Math.max(0,tm.from-tm.left):0;tm.from=null;if(w<1&&!lap)return;const a=stat();put('pages',{tst:{d:today(),l:a.l+(lap?1:0),s:Math.round(a.s+w)}})};
const hm=s=>`${pad(Math.floor(s/3600))}:${pad(Math.floor(s/60)%60)}`;
function timerUI(){
  const t=$('#timer');if(t.hidden)return;const s=TS(),cap=(v,x,on,l='')=>`<button class="cap" data-a="tset" data-v="${v}" aria-pressed="${on}"${l?` aria-label="${l}"`:''}>${x}</button>`,y=t.querySelector('.tp')?.scrollTop||0;
  const line=(n,k,L,M={})=>`<div class="sl"><span>${n}</span><div>${Object.entries(L).map(([v,x])=>`<button class="si" data-a="tsnd" data-k="${k}" data-v="${v}" aria-pressed="${s[k]===v}" aria-label="${n}: ${x}" title="${x}">${ICO[M[v]||v]}</button>`).join('')}</div></div>`;
  t.innerHTML=`<div class="tp" role="dialog" aria-label="Focus drive"><button class="ib tx0" data-a="timer" aria-label="Close">${ic('x')}</button>
  <div class="hero"><img src="${as('ui/hero.webp')}" alt="BA Focus Time"></div>
  <div class="deck">
  <svg class="scene" viewBox="0 -35 1000 515" role="img" aria-label="An oval road with the blue car driving round it"><defs><linearGradient id="edge" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#e1e9f4"/><stop offset=".4" stop-color="#617891"/><stop offset=".7" stop-color="#c6d9f2"/><stop offset="1" stop-color="#6d8cb2"/></linearGradient><linearGradient id="asphalt" x1="0" y1="0" x2="0" y2="1"><stop stop-color="#394455"/><stop offset=".5" stop-color="#293341"/><stop offset="1" stop-color="#172535"/></linearGradient><radialGradient id="display"><stop stop-color="#122e51"/><stop offset=".72" stop-color="#091727"/><stop offset="1" stop-color="#060e1a"/></radialGradient><filter id="soft1" x="-50%" y="-100%" width="200%" height="300%"><feGaussianBlur stdDeviation="6"/></filter></defs>
  <ellipse cx="500" cy="250" rx="462" ry="200" fill="#020712" opacity=".6" filter="url(#soft1)"/><ellipse cx="500" cy="234" rx="455" ry="193" fill="url(#asphalt)" stroke="url(#edge)" stroke-width="7"/><ellipse cx="500" cy="234" rx="449" ry="187" fill="none" stroke="#cad5df" stroke-opacity=".65" stroke-width="2"/><ellipse cx="500" cy="234" rx="365" ry="115" fill="url(#display)" stroke="#17293f" stroke-width="8"/><ellipse cx="500" cy="234" rx="366" ry="116" fill="none" stroke="url(#edge)" stroke-width="2.5"/><ellipse cx="500" cy="234" rx="371" ry="121" fill="none" stroke="#7c9fb8" stroke-opacity=".5"/>
  <g id="segments"></g><path id="route" d="M500 78A410 156 0 1 0 500 390A410 156 0 1 0 500 78" fill="none"/><path id="carRoute" d="M500 72A425 162 0 1 0 500 396A425 162 0 1 0 500 72" fill="none"/>
  <text x="500" y="164" class="tmode" text-anchor="middle">${tm.mode==='f'?'focus':'break'}</text><text id="tclock" class="clock" x="500" y="274" text-anchor="middle" role="timer">${mmss()}</text><text id="tkm" class="tkm" x="500" y="318" text-anchor="middle"></text>
  <g id="carPos" pointer-events="none"><ellipse cx="0" cy="3" rx="105" ry="14" fill="#020815" opacity=".55" filter="url(#soft1)"/><image id="cSide" href="${as('ui/side.webp')}" x="-126" y="-91" width="252" height="111" preserveAspectRatio="xMidYMax meet"/><image id="cFront" href="${as('ui/front.webp')}" x="-68" y="-77" width="136" height="89" preserveAspectRatio="xMidYMax meet" opacity="0"/><image id="cTop" href="${as('ui/top.webp')}" x="-68" y="-77" width="136" height="89" preserveAspectRatio="xMidYMax meet" opacity="0"/></g></svg>
  <p class="arr" role="status">${tm.done?(tm.mode==='b'?'You reached your destination. Time for a break.':'Break’s over. Ready for another lap?'):''}</p>
  <div class="row wrap r1">${[15,20,25,30,45].map(n=>cap(n,n,tm.mode==='f'&&tm.min===n,n+' minutes')).join('')}${cap('b','Break',tm.mode==='b')}<span class="step"><button data-a="tadd" data-v="-1" aria-label="One minute less">−</button><input id="tmin" type="text" inputmode="numeric" maxlength="3" value="${tm.min}" aria-label="How many minutes"><span>min</span><button data-a="tadd" data-v="1" aria-label="One minute more">+</button></span></div>
  <div class="row wrap r2"><button class="go1" data-a="trun">${tm.run?'Pause':tm.left<tm.min*60?'Resume':'Start'}</button><button class="go2" data-a="treset">Start over</button></div>
  </div>
  <div class="side2">
  <div class="cock"><img src="${as('ui/dash.webp')}" alt="The blue and cream dashboard of the car"><div class="tab1"><div><span>Laps today</span><b id="tl1"></b></div><div><span>Total time</span><b id="tl2"></b></div><div><span>Goal</span><b>4 laps</b></div></div><span class="gear" id="gear">P</span></div>
  <div class="snds">${line('While driving','af',AMB)}${line('On a break','ab',AMB)}${line('On arrival','sf',FIN,FI)}
  <div class="row wrap set"><label>Volume <input id="tvol" type="range" min="0" max="1" step=".05" value="${s.vol}"></label><label><input id="tauto" type="checkbox" ${s.auto?'checked':''}> Start the next one automatically</label></div></div></div></div>`;
  t.querySelector('.tp').scrollTop=y;RT=null;ride();
}
function ride(){
  const r=$('#carPos');if(!r)return;
  if(!RT){const a=$('#route'),c=$('#carRoute'),L=a.getTotalLength(),g=$('#segments'),sg=[];for(let i=0;i<N52;i++){const p=a.getPointAtLength(L*(i+.1)/N52),q=a.getPointAtLength(L*(i+.72)/N52),e=document.createElementNS('http://www.w3.org/2000/svg','path');e.setAttribute('d',`M${p.x} ${p.y}L${q.x} ${q.y}`);e.setAttribute('class','sgm');g.append(e);sg.push(e)}RT={c,CL:c.getTotalLength(),sg}}
  const p=Math.min(1,Math.max(0,1-tm.left/(tm.min*60))),{c,CL,sg}=RT,l=CL*p,q=c.getPointAtLength(l),a=c.getPointAtLength((l+CL-2)%CL),b=c.getPointAtLength((l+2)%CL),dx=b.x-a.x,dy=b.y-a.y,n=Math.hypot(dx,dy)||1,h=dx/n,v=dy/n,k=.9+.1*(q.y-72)/324,bl=Math.max(0,Math.min(1,(Math.abs(v)-.83)/.11)),u=bl*bl*(3-2*bl),m=tm.run&&!calm()?Math.sin(performance.now()/170)*.7:0;
  r.setAttribute('transform',`translate(${q.x} ${q.y+17*Math.max(0,(q.y-234)/162)+m}) scale(${k})`);$('#cSide').setAttribute('transform',`scale(${(h>0?-1:1)*(1-.33*u)} 1)`);$('#cSide').setAttribute('opacity',1-u);$('#cFront').setAttribute('opacity',v>0?u:0);$('#cTop').setAttribute('opacity',v<0?u:0);
  sg.forEach((e,i)=>e.classList.toggle('lit',p>=(i+1)/N52));
  const x=$('#tclock');if(x.textContent!==mmss())x.textContent=mmss();$('#tkm').textContent=(p*tm.min*CAR).toFixed(1)+' km';
  const z=stat(),now=tm.mode==='f'&&tm.from!=null?tm.from-tm.left:0;$('#tl1').textContent=z.l;$('#tl2').textContent=hm(z.s+now);$('#gear').textContent=tm.run?'D':'P';
}
function frame(){raf=0;if(!tm.run||$('#timer').hidden)return;tm.left=Math.max(0,(tm.end-Date.now())/1000);ride();raf=requestAnimationFrame(frame)}
function tick(){
  if(!tm.run)return;tm.left=Math.max(0,(tm.end-Date.now())/1000);const b=$('#tb span');if(b)b.textContent=mmss();
  if($('#timer').hidden===false&&!raf)frame();
  if(tm.left<=0){
    clearInterval(ti);hush();const s=TS(),was=tm.mode;bank(was==='f');chime(s.sf,was==='b');
    const m=was==='f'?'b':'f';tm={mode:m,min:s[m],left:s[m]*60,run:false,end:0,done:true,from:null};
    if($('#timer').hidden)toast(was==='f'?'You reached your destination. Time for a break.':'Break’s over. Ready for another lap?',null,12000);
    if(s.auto)setTimeout(()=>{if(!tm.run)A.trun()},4500);timerUI();tools();
  }
}
function stopT(){clearInterval(ti);hush();if(tm.run)bank(false);tm.run=false}
function tMin(n){n=Math.min(180,Math.max(1,Math.round(n)||1));stopT();tm={...tm,min:n,left:n*60,done:false};if(TS()[tm.mode]!==n)setTS({[tm.mode]:n});timerUI();tools()}
Object.assign(A,{
  timer(){const t=$('#timer');t.hidden=!t.hidden;if(!t.hidden&&!tm.run&&tm.left===tm.min*60&&!tm.done){tm.min=TS()[tm.mode];tm.left=tm.min*60}if(t.hidden&&!tm.run)hush();timerUI();if(tm.run&&!raf)frame()},
  tset(v){tm.mode=v==='b'?'b':'f';tMin(v==='b'?TS().b:+v)},tadd(v){tMin(tm.min+ +v)},treset(){tMin(tm.min)},
  tsnd(v,b){const k=b.dataset.k;setTS({[k]:v});timerUI();document.querySelector(`#timer [data-k=${k}][data-v=${v}]`)?.focus({preventScroll:true});
    if(k==='sf'){chime(v);return}if(tm.run){if(k==='a'+tm.mode)ambient(v)}else{clearTimeout(trying);ambient(v);trying=setTimeout(()=>{if(!tm.run)hush()},6000)}},
  trun(){audio();clearTimeout(trying);if(tm.run){tm.left=Math.max(0,(tm.end-Date.now())/1000);stopT()}else{tm.run=true;tm.done=false;tm.from=tm.left;tm.end=Date.now()+tm.left*1000;ti=setInterval(tick,500);ambient(TS()['a'+tm.mode])}timerUI();tools();if(tm.run&&!raf)frame()}
});
document.addEventListener('change',e=>{if(e.target.id==='tmin')tMin(parseInt(e.target.value,10));if(e.target.id==='tauto')setTS({auto:e.target.checked})});
document.addEventListener('input',e=>{if(e.target.id==='tvol'){setTS({vol:+e.target.value});if(am)am.g.gain.setTargetAtTime(+e.target.value,ac.currentTime,.1)}});
