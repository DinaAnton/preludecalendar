/* Save pages as PDF, JPG or PNG, and calendar backups */
const PW=1280,PH=905;
let PK=null;
const pack=()=>PK=window.PACK?Promise.resolve(window.PACK):PK||new Promise((y,n)=>{const e=document.createElement('script');e.src='pack.js';e.onload=()=>window.PACK?y(window.PACK):n(Error('pack'));e.onerror=()=>{PK=null;n(Error('pack'))};document.head.append(e)});
async function css(){
  const K=await pack();
  return K.css.replace(/url\(((?:bg|f|ui)\/[^)]+)\)/g,(m,u)=>K.files[u]?`url(${K.files[u]})`:'none');
}
async function shot(state,scale,style){
  await pack();
  const keep={view,cur,pg};({view,cur,pg}=state);printing=true;let html;
  try{const[a,b]=V[view](),k=skey();html=[a,b].map((h,i)=>`<section class="page ${i?'pR':'pL'}${(view==='inner'&&!i)||(view==='end'&&i)?' plate':''}"><div class="in"><div class="c">${h}<div class="lines"></div></div><div class="layer">${stHTML(k,i)}</div></div></section>`).join('')}
  finally{({view,cur,pg}=keep);printing=false}
  const w=document.createElement('div');w.className='print';w.innerHTML=html+'<div class="rings"></div>';
  w.querySelectorAll('textarea').forEach(t=>{const d=document.createElement('div');d.className='ta hand';d.textContent=t.value||'\u00a0';t.replaceWith(d)});
  w.querySelectorAll('input').forEach(t=>{const d=document.createElement('div');d.className='hand';d.textContent=t.value;t.replaceWith(d)});
  w.querySelectorAll('[id]').forEach(e=>e.removeAttribute('id'));w.querySelectorAll('[loading]').forEach(e=>e.removeAttribute('loading'));
  document.body.append(w);await document.fonts.ready;
  const h=Math.max(PH,...[...w.querySelectorAll('.c')].map(e=>e.scrollHeight));w.style.height=h+'px';w.style.position='static';
  return paint(w,PW,h,scale,style);
}
async function paint(w,W,h,scale,style){
  w.style.height=h+'px';w.style.position='static';
  const back=window.FILES?Object.fromEntries(Object.entries(FILES).map(x=>[x[1],x[0]])):{};
  for(const i of w.querySelectorAll('img')){const u=i.getAttribute('src');let v=PACK.files[back[u]||u]||'';if(u.startsWith('data:'))v=u;else if(u.startsWith('/_blob/'))try{const r=await fetch(u);if(r.ok)v=await toData(await r.blob())}catch{}i.src=v}
  const x=new XMLSerializer().serializeToString(w);w.remove();
  const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${h}" data-look="light" data-hand="${document.documentElement.dataset.hand}" data-ui="${document.documentElement.dataset.ui}"><style>${style.replace(/&/g,'&amp;').replace(/</g,'&lt;')}</style><foreignObject width="100%" height="100%">${x}</foreignObject></svg>`;
  const im=new Image();im.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);await im.decode();await nap(60);
  const cv=document.createElement('canvas');cv.width=W*scale;cv.height=h*scale;const g=cv.getContext('2d');g.fillStyle='#f3f8fd';g.fillRect(0,0,cv.width,cv.height);g.drawImage(im,0,0,cv.width,cv.height);
  return cv;
}
const blobOf=(cv,t)=>new Promise((y,n)=>cv.toBlob(b=>b?y(b):n(Error('blob')),t,.92));
function half(cv,i){const c=document.createElement('canvas');c.width=cv.width/2;c.height=cv.height;c.getContext('2d').drawImage(cv,-i*cv.width/2,0);return c}
async function pdf(cs){
  const enc=new TextEncoder(),out=[],off=[];let n=0;const w=x=>{const b=typeof x==='string'?enc.encode(x):x;out.push(b);n+=b.length};
  w('%PDF-1.4\n');const kids=cs.map((_,i)=>`${3+i*3} 0 R`).join(' ');
  const o=(i,s)=>{off[i]=n;w(`${i} 0 obj\n${s}`)};
  o(1,'<</Type/Catalog/Pages 2 0 R>>\nendobj\n');o(2,`<</Type/Pages/Count ${cs.length}/Kids[${kids}]>>\nendobj\n`);
  cs.forEach((c,i)=>{const k=3+i*3,W=c.w*c.k,H=c.h*c.k,t=`q ${W.toFixed(2)} 0 0 ${H.toFixed(2)} 0 0 cm /I Do Q`;
    o(k,`<</Type/Page/Parent 2 0 R/MediaBox[0 0 ${W.toFixed(2)} ${H.toFixed(2)}]/Contents ${k+1} 0 R/Resources<</XObject<</I ${k+2} 0 R>>>>>>\nendobj\n`);
    o(k+1,`<</Length ${t.length}>>\nstream\n${t}\nendstream\nendobj\n`);
    o(k+2,`<</Type/XObject/Subtype/Image/Width ${c.w}/Height ${c.h}/ColorSpace/DeviceRGB/BitsPerComponent 8/Filter/DCTDecode/Length ${c.b.length}>>\nstream\n`);w(c.b);w('\nendstream\nendobj\n')});
  const x=n,N=3+cs.length*3;w(`xref\n0 ${N}\n0000000000 65535 f \n${off.slice(1).map(v=>String(v).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<</Size ${N}/Root 1 0 R>>\nstartxref\n${x}\n%%EOF`);
  return new Blob(out,{type:'application/pdf'});
}
const page4pdf=async cv=>({b:new Uint8Array(await(await blobOf(cv,'image/jpeg')).arrayBuffer()),w:cv.width,h:cv.height,k:841.89/PW*(PW/cv.width)*(cv.width<cv.height*1.1?.8:1)});
async function give(filename,data,imgs){
  if(SOLO&&!window.claude){if(await shareFile(filename,data))return;const u=URL.createObjectURL(data instanceof Blob?data:new Blob([data],{type:'text/plain;charset=utf-8'})),a=document.createElement('a');a.href=u;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),60000);toast('Downloaded: '+filename,null,5000);return}
  let d=null;try{d=await Promise.race([window.claude?.use?.('downloads'),nap(4000)])}catch{}
  if(d)try{await d.save({filename,data});toast('Saved: '+filename);return}catch(e){if(e?.code==='declined'){toast('Not saved');return}why=e?.code||'save'}
  const blob=data instanceof Blob?data:new Blob([data],{type:'text/plain;charset=utf-8'}),u=URL.createObjectURL(blob);
  try{const a=document.createElement('a');a.href=u;a.download=filename;a.click()}catch{}
  const txt=typeof data==='string',pics=imgs||(blob.type.startsWith('image/')?[u]:[]);
  side('Get it from here',`<p>If the download didn’t start, this view is blocking it. It works normally in its own tab:</p><p><a class="btn lk" href="${SELF}" target="_blank" rel="noopener">Open the calendar in a tab</a></p>${pics.length?`<h3>Or keep the picture now</h3><p class="soft">Right-click it and choose “Save image as”. On a phone, press and hold it.</p>${pics.map(p=>`<img class="pv" src="${p}" alt="Calendar page">`).join('')}`:''}${txt?`<h3>Or copy it now</h3><p class="soft">Paste it into a file named ${esc(filename)}</p><button class="btn q" data-a="cpy">Copy</button><textarea id="cp" readonly rows="9" aria-label="File contents">${esc(data.replace(/^\ufeff/,''))}</textarea>`:''}`);
}
const side=(t,b)=>{dlg(`<div class="mh"><h2>${t}</h2><button class="ib" data-a="shut" aria-label="Close">${ic('x')}</button></div><div class="mb">${b}</div>`,'side');$('#dlg .mb').scrollTop=0};
/* Excel expects the separators of the computer it runs on */
const DC=(1.1).toLocaleString().includes(',');
let made=null;
async function shareFile(n,data){
  if(!matchMedia('(pointer:coarse)').matches||!navigator.canShare)return false;
  const ty={pdf:'application/pdf',jpg:'image/jpeg',png:'image/png',json:'application/json',csv:'text/csv',txt:'text/plain'}[n.split('.').pop()]||'application/octet-stream',f=new File([data],n,{type:ty});
  if(!navigator.canShare({files:[f]}))return false;
  const go=()=>navigator.share({files:[f]});
  try{await go();return true}catch(e){if(e.name==='AbortError')return true;if(e.name!=='NotAllowedError')return false}
  side('Ready',`<p style="margin:14px 0">${esc(n)}</p><button class="btn" id="shf">Keep it</button>`);$('#shf').onclick=()=>go().then(shut,e=>{if(e.name!=='AbortError')toast('Sharing didn’t open. Try again.')});return true;
}
const fname=s=>'doukas-drive-'+(s.view==='day'?s.cur:s.view==='week'?'week-'+mon(s.cur):s.view==='month'?ymOf(s.cur):s.view==='year'?yOf():s.view==='pages'?s.pg:s.view);
const pic=(n,v,on,x)=>`<label class="op"><input type="radio" name="${n}" value="${v}" ${on?'checked':''}><span>${x}</span></label>`;
function saveDlg(){
  const a=view==='month'?clamp(ymOf(cur)+'-01'):cur,z=view==='month'?clamp(ymOf(cur)+'-'+dim(ymOf(cur))):cur,bk=k=>`<i class="bkk ${k}"><u></u><u></u></i>`;
  side('Save pages',`<form data-f="savep"><h3>Which pages?</h3><div class="ops">${pic('w','b',1,bk('b')+'Both')}${pic('w','0',0,bk('l')+'Left')}${pic('w','1',0,bk('r')+'Right')}${pic('w','r',0,bk('m')+'Several days')}</div>
  <div class="two" id="rng" hidden><label>From<input id="sa" type="date" min="${MIN}" max="${MAX()}" value="${a}"></label><label>To<input id="sz" type="date" min="${MIN}" max="${MAX()}" value="${z}"></label></div>
  <div id="fmt"><h3>Which format?</h3><div class="ops t3">${pic('t','pdf',1,'<b>PDF</b>for printing')}${pic('t','jpg',0,'<b>JPG</b>for sharing')}${pic('t','png',0,'<b>PNG</b>best quality')}</div></div><button class="btn wide">Prepare it</button></form>`);
}
document.addEventListener('change',e=>{if(e.target.name==='w'){const r=e.target.value==='r';$('#rng').hidden=!r;$('#fmt').hidden=r}});
F.savep=async f=>{
  const w=f.elements.w.value,t=w==='r'?'pdf':f.elements.t.value,s={view,cur,pg},say=x=>{const p=$('#dlg .prog');if(p)p.textContent=x};
  let list=[s];if(w==='r'){let a=clamp($('#sa').value||cur),z=clamp($('#sz').value||a);if(z<a)[a,z]=[z,a];list=[];for(let d=a;d<=z;d=plus(d,1))list.push({view:'day',cur:d,pg})}
  if(list.length>62){toast('Up to two months at a time, so the file doesn’t get too big',null,5000);return}
  side('Preparing your pages…','<p class="prog soft" style="margin-top:18px">Just a moment</p>');
  try{
    const st=await css(),cs=[],im=[];
    for(const[i,x]of list.entries()){say(`${i+1} of ${list.length}`);let c=await shot(x,list.length>1?1.4:2,st);if(w==='0'||w==='1')c=half(c,+w);cs.push(t==='pdf'?await page4pdf(c):c);if(im.length<62)im.push(URL.createObjectURL(await blobOf(c,'image/jpeg')));if(!$('#dlg').open)return}
    const data=t==='pdf'?await pdf(cs):await blobOf(cs[0],t==='png'?'image/png':'image/jpeg');
    made={name:(w==='r'?`doukas-drive-${list[0].cur}-to-${list.at(-1).cur}`:fname(s)+(w==='0'?'-left':w==='1'?'-right':''))+'.'+t,data};
    made.imgs=t==='pdf'?im:[URL.createObjectURL(data)];
    side('Ready',`<p class="soft" style="margin:14px 0">${t.toUpperCase()}, ${(data.size/1048576).toLocaleString('en-IE',{maximumFractionDigits:1,minimumFractionDigits:1})} MB${list.length>1?`, ${list.length} days`:''}</p><button class="btn wide" data-a="getp">Download</button><img class="pv" src="${im[0]}" alt="Preview">`);
  }catch(e){console.error(e);side('That didn’t work',`<p style="margin-top:16px">Something stopped the picture. This line says what went wrong:</p><p class="soft">${esc(String(e?.message||e).slice(0,160))}</p><button class="btn" data-a="savep" style="margin-top:14px">Try again</button>`)}
};
function asText(){
  const o=[`DOUKAS DRIVE ${years().join(', ')}`,''],all=tasks();
  for(let s=MIN;s<=MAX();s=plus(s,1)){const d=day(s),t=tasksOn(s,all),h=Object.entries(d.h||{}).filter(x=>x[1]);
    if(!t.length&&!d.n&&!d.m&&!h.length&&!d.op&&!d.ph&&!song(s))continue;
    o.push(`${nice(s)} ${s.slice(0,4)}`);if(d.m)o.push('  Mood: '+MOOD[d.m-1][0]);t.forEach(x=>o.push(`  [${isDone(x,s)?'x':' '}] ${x.h?x.h+' ':''}${x.x}${x.n?' ('+x.n.replace(/\n/g,' ')+')':''}`));h.forEach(([k,v])=>o.push(`  ${pad(k)}:00 ${v}`));if(d.n)o.push('  '+d.n.replace(/\n/g,'\n  '));if(song(s))o.push(`  Song: ${song(s).x?song(s).x+' ':''}${songUrl(song(s).u)}`);if(d.ph)o.push('  Photo'+(d.ph.x?': '+d.ph.x:''));if(d.op)o.push('  Daily note: '+noteOf(s));o.push('')}
  const L=(t,a)=>a?.length&&o.push(t,...a.map(x=>`  ${x.k?'[x] ':'- '}${x.x}`),'');
  for(const m in C.months||{}){const x=C.months[m];if(!x)continue;L('Goals '+m,x.g);if(x.n)o.push('Notes '+m,'  '+x.n,'');if(x.fin?.length)o.push('Money '+m,...x.fin.map(f=>`  ${f.d} ${f.t==='i'?'+':'-'}${f.a} € ${f.x||f.c}`),'')}
  if(C.pages?.tel?.n)o.push('My numbers','  '+C.pages.tel.n.replace(/\n/g,'\n  '),'');if(evs().length)o.push('Dates',...evs().map(e=>`  ${short(yOf()+'-'+e.md)} ${e.x}`));
  return o.join('\r\n');
}
function asCSV(){
  const q=x=>{x=String(x??'');if(/^[=+\-@]/.test(x))x="'"+x;return'"'+x.replace(/"/g,'""')+'"'},r=[['Date','Type','Text','Time','Done','Amount','Note']],all=tasks();
  for(let s=MIN;s<=MAX();s=plus(s,1)){tasksOn(s,all).forEach(t=>r.push([s,'Task',t.x,t.h||'',isDone(t,s)?'yes':'no','',t.n||'']));const d=day(s);if(d.m)r.push([s,'Mood',MOOD[d.m-1][0]]);habits().forEach(h=>d.b?.[h.id]&&r.push([s,'Habit',h.x,'','yes']));if(song(s))r.push([s,'Song',song(s).x||'','','','',songUrl(song(s).u)]);if(d.n)r.push([s,'Note',d.n])}
  for(const m in C.months||{})(C.months[m]?.fin||[]).forEach(f=>r.push([f.d,f.t==='i'?'Income':'Expense',f.x||f.c,'','',String(f.a).replace('.',DC?',':'.'),f.c]));
  return'\ufeff'+r.map(x=>x.map((v,i)=>i===5&&v?`"${v}"`:q(v)).join(DC?';':',')).join('\r\n');
}
Object.assign(A,{
  savep(){shut();saveDlg()},getp(){if(made)give(made.name,made.data,made.imgs)},
  backup(){const it=(v,i,n,t)=>`<button class="mi" data-a="bk" data-v="${v}">${st(i)}<span><b>${n}</b><small>${t}</small></span></button>`;
    side('Backup',`<p class="soft" style="margin-top:14px">Every year, with everything you’ve written.</p><h3>To keep safe</h3><div class="ml">${it('json','i-keep','Full backup','A .json file, the only kind you can load back here')}</div>
    <h3>To view elsewhere</h3><div class="ml">${it('txt','i-text','For reading','Plain text .txt')}${it('csv','i-table','For Excel','A .csv table')}<button class="mi" data-a="savep">${st('i-pages')}<span><b>As pages</b><small>PDF, JPG or PNG, just as they look</small></span></button></div>
    <h3>Restore</h3><label class="mi file2">${st('i-load')}<span><b>Load a backup</b><small>Choose a .json file you saved earlier</small></span><input id="rf" type="file" accept=".json,application/json"></label>`)},
  cpy(){const t=$('#cp');t.select();const ok=()=>toast('Copied');(navigator.clipboard?.writeText?navigator.clipboard.writeText(t.value):Promise.reject()).then(ok,()=>{document.execCommand('copy')?ok():toast('Press Ctrl+C to copy')})},
  async bk(v){if(v==='json')LS.set('bkat',today());let docs=C;if(v==='json'){toast('Preparing the backup…',null,20000);docs=await allDocs()}give(`doukas-drive-${today()}.${v}`,v==='json'?JSON.stringify({v:1,app:'doukas-2027',at:new Date().toISOString(),docs},null,1):v==='txt'?asText():asCSV())}
});
