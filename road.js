/* The electronic safe and the useful numbers in Greece */
let safeOpen=false,safeT=0;
const safeNotes=()=>Object.keys(C).filter(k=>k.startsWith('d-')).flatMap(k=>Object.keys(C[k]||{}).filter(s=>C[k][s]?.fv)).sort();
function safePage(){
  const f=safeNotes(),n=f.length;
  if(printing)return n?`<div class="jar">${f.map(s=>`<div><div class="slip">${esc(noteOf(s))}</div><p class="soft sm" style="margin-top:6px">${short(s)}</p></div>`).join('')}</div>`:'<p class="empty">Nothing inside yet.</p>';
  return `<p class="soft">${n?`${n===1?'One note':n+' notes'} for the days that need a little fuel.`:'Open a daily note you like and tap “Put it in the safe”. It will be waiting for you here.'}</p>
  <div class="safe ${safeOpen?'open':''}" id="safe"><img src="${as('ui/safe-body.webp')}" alt="">
    <div class="vault">${n?f.map(s=>`<button class="sn" data-a="note" data-d="${s}" ${safeOpen?'':'tabindex="-1"'}><small>${short(s)}</small>${esc(noteOf(s))}</button>`).join(''):`<p>Nothing inside yet.<br>There’s plenty of room.</p>`}</div>
    <button class="door" data-a="safe" aria-expanded="${safeOpen}" aria-label="${safeOpen?'Close the safe':'Open the safe'}"><span class="dback"></span><span class="dface"><img src="${as('ui/safe-door.webp')}" alt=""><i class="key k1"></i><i class="key k2"></i><i class="key k3"></i><i class="key k4"></i><span class="led" aria-hidden="true">●●●●</span><span class="hub"><img src="${as('ui/safe-wheel.webp')}" alt=""></span></span></button>
  </div>
  <button class="btn q sbtn" data-a="safe">${safeOpen?'Close the safe':'Open the safe'}</button>`;
}
A.safe=()=>{
  const e=$('#safe');if(!e)return;clearTimeout(safeT);const on=!safeOpen,b=$('.sbtn');
  const set=()=>{safeOpen=on;e.classList.remove('dial');e.classList.toggle('open',on);b.textContent=on?'Close the safe':'Open the safe';const d=e.querySelector('.door');d.setAttribute('aria-expanded',on);d.setAttribute('aria-label',b.textContent);e.querySelectorAll('.sn').forEach(x=>on?x.removeAttribute('tabindex'):x.setAttribute('tabindex','-1'))};
  if(!on||calm()){set();return}e.classList.add('dial');safeT=setTimeout(set,900);
};
const NUM=[['112','Any emergency',''],['100','Police',''],['166','Ambulance','EKAB'],['199','Fire service',''],['108','Coast guard',''],['1571','Tourist police',''],['10400','Roadside help','ELPA'],['1154','Roadside help','Express Service']];
const phones=()=>`<section class="b nums"><h2>Useful numbers in Greece</h2><div class="tel">${NUM.map(([n,t,s])=>`<a href="tel:${n}"><b>${n}</b><span>${t}${s?`<small>${s}</small>`:''}</span></a>`).join('')}</div><h3>My numbers</h3>${area('tel',C.pages?.tel?.n,'Insurance, garage, a friend with a tow rope',3)}</section>`;
