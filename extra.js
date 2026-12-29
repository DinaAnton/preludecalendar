/* Song and photo of the day, calendar on your computer */
const songUrl=t=>{const m=String(t||'').match(/(?:https?:\/\/)?(?:[a-z0-9-]+\.)+[a-z]{2,}(?:[\/?#][^\s<>"]*)?/i);if(!m)return'';try{const u=new URL(/^https?:/i.test(m[0])?m[0]:'https://'+m[0]);u.protocol='https:';return u.href}catch{return''}};
const songAt=u=>{try{const h=new URL(u).hostname.replace(/^(www|m|open|music)\./,'');return/youtu/.test(h)?'YouTube':h.includes('spotify')?'Spotify':h}catch{return''}};
const embed=u=>{
  if(!SOLO||!/^https?:$/.test(location.protocol)||!navigator.onLine)return'';
  let m=u.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?(?:[^#]*&)?v=|shorts\/|embed\/|live\/))([\w-]{11})/);if(m)return`https://www.youtube-nocookie.com/embed/${m[1]}?autoplay=1&playsinline=1&rel=0`;
  m=u.match(/open\.spotify\.com\/(?:intl-[a-z]+\/)?(track|album|playlist|episode)\/(\w+)/);return m?`https://open.spotify.com/embed/${m[1]}/${m[2]}?autoplay=1`:'';
};
const song=s=>{const g=day(s).sg;return g&&songUrl(g.u)?g:null};
const songCard=s=>{const g=song(s);return g?`<section class="b song"><a href="${esc(songUrl(g.u))}" target="_blank" rel="noopener noreferrer" data-song="${esc(songUrl(g.u))}">${st('i-note')}<span><b class="hand">${esc(g.x||'My song')}</b><small>Song of the day · ${esc(songAt(g.u))}</small></span><i class="ply" aria-hidden="true"></i></a><button class="btn l" data-a="song" data-v="${s}" aria-label="Change the song">Change</button></section>`:''};
const dayX=s=>{const a=printing||song(s)?'':`<button class="btn q bdb" data-a="song" data-v="${s}">Song of the day</button>`;return songCard(s)+(a?`<div class="row wrap dayx">${a}</div>`:'')};
let sgD='';
F.song=()=>{
  const u=songUrl($('#sgu').value);if(!u){toast('Add a link, for example from YouTube or Spotify');$('#sgu').focus();return}
  setDay(sgD,{sg:{u,x:$('#sgx').value.trim()}});shut();render();
};
const player=document.createElement('div');player.id='play';player.hidden=true;document.body.append(player);
document.addEventListener('click',e=>{
  const a=e.target.closest?.('a[data-song]');if(!a)return;if(Date.now()<noClick||stk){e.preventDefault();return}
  const v=embed(a.dataset.song);if(!v)return;e.preventDefault();
  player.className=v.includes('spotify')?'sp':'';player.innerHTML=`<div class="row"><span class="hand">${esc(a.querySelector('b').textContent)}</span><button class="ib sp" data-a="stopsong" aria-label="Close the song">${ic('x')}</button></div><iframe src="${esc(v)}" title="Song of the day" allow="autoplay; encrypted-media; fullscreen" referrerpolicy="strict-origin-when-cross-origin"></iframe><a href="${esc(a.dataset.song)}" target="_blank" rel="noopener noreferrer">If it doesn’t play, open it on ${esc(songAt(a.dataset.song))}</a>`;player.hidden=false;
},true);

let AST=null;const phK=s=>'k-ph-'+s;
const phSrc=s=>{const p=day(s).ph;return!p?'':p.a&&!(SOLO&&!window.claude)?'/_blob/'+p.a:C[phK(s)]?.img||''};
function picBox(s,m){
  const u=phSrc(s),p=day(s).ph;
  if(u)return`<div class="photo mine"><button data-a="phbig" data-v="${s}" aria-label="See the photo larger"><img src="${esc(u)}" alt="${esc(p.x||'Photo of the day')}" style="aspect-ratio:${Math.max(.85,Math.min(1.7,+p.r||1.3))}"></button>${p.x?`<span class="hand">${esc(p.x)}</span>`:''}</div>`;
  return`<div class="photo"><img src="${as(`m/${m}.webp`)}" alt="${MN[m-1]}">${printing?'':`<label class="phadd" title="Add a photo of the day">${st('i-camera')}<span>Photo</span><input type="file" accept="image/*" data-ph="${s}" aria-label="Add a photo of the day"></label>`}</div>`;
}
async function shrink(f,max,q){
  let im;try{im=await createImageBitmap(f,{imageOrientation:'from-image'})}catch{im=new Image();im.src=URL.createObjectURL(f);await im.decode()}
  const w=im.width||im.naturalWidth,h=im.height||im.naturalHeight,k=Math.min(1,max/Math.max(w,h)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(w*k));c.height=Math.max(1,Math.round(h*k));
  const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);g.imageSmoothingQuality='high';g.drawImage(im,0,0,c.width,c.height);return{b:await new Promise((y,n)=>c.toBlob(b=>b?y(b):n(Error('blob')),'image/jpeg',q)),r:Math.round(w/h*1000)/1000};
}
const toData=b=>new Promise((y,n)=>{const r=new FileReader();r.onload=()=>y(r.result);r.onerror=()=>n(r.error);r.readAsDataURL(b)});
const orphan=a=>{if(a)LS.set('orph',[...(LS.get('orph')||[]),{a,t:Date.now()}])};
const usedPh=a=>Object.keys(C).some(k=>k.startsWith('d-')&&Object.values(C[k]||{}).some(d=>d?.ph?.a===a));
async function sweep(){if(!AST||mode!=='ok')return;const o=LS.get('orph')||[],keep=[];for(const x of o){if(Date.now()-x.t<15000){keep.push(x);continue}if(usedPh(x.a))continue;try{await AST.delete(x.a)}catch{keep.push(x)}}if(o.length)LS.set('orph',keep)}
setInterval(sweep,20000);
async function savePhoto(s,f,cap){
  const loc=SOLO&&!window.claude;
  if(!loc&&!AST){toast('Photos can’t be uploaded here. Open the calendar inside Claude.',null,6000);return false}
  toast('Adding the photo…',null,60000);let z;
  try{z=await shrink(f,loc?1200:1800,loc?.82:.87)}catch{toast('That picture couldn’t be opened. Try a JPG or PNG.',null,6000);return false}
  const old=day(s).ph,x=cap??old?.x??'';
  try{
    if(loc){put(phK(s),{img:await toData(z.b)});setDay(s,{ph:{a:null,r:z.r,x}})}
    else{const u=await AST.upload(z.b,{type:'image/jpeg'});setDay(s,{ph:{a:u.id,r:z.r,x}});if(old?.a&&old.a!==u.id)orphan(old.a)}
  }catch(e){console.warn('photo',e);toast(e?.code==='quota_or_state'?'There’s no space left for photos. Remove an old one.':'The photo wasn’t uploaded. Try again.',null,6000);return false}
  toast('Photo added');render();return true;
}
document.addEventListener('change',async e=>{const s=e.target.dataset?.ph,f=e.target.files?.[0];if(!s||!f)return;if($('#dlg').open){const c=$('#phx')?.value;shut();await savePhoto(s,f,c)}else savePhoto(s,f)});
let phD='';const phCap=()=>{const i=$('#phx');if(i&&phD&&day(phD).ph&&(day(phD).ph.x||'')!==i.value.trim()){setDay(phD,{ph:{x:i.value.trim()}});render()}};
document.addEventListener('focusout',e=>{if(e.target.id==='phx')phCap()});

async function allDocs(){
  const o=JSON.parse(JSON.stringify(C));let miss=0;
  for(const k in o)if(k.startsWith('d-'))for(const s in o[k]){const a=o[k][s]?.ph?.a;if(!a||o[phK(s)]?.img)continue;try{const r=await fetch('/_blob/'+a);if(!r.ok)throw 0;o[phK(s)]={img:await toData(await r.blob())}}catch{miss++}}
  for(const k in o)if(k.startsWith('k-ph-')){const s=k.slice(5);if(!o['d-'+s.slice(0,7)]?.[s]?.ph)delete o[k]}
  if(miss)toast(miss===1?'One photo didn’t make it into the backup':miss+' photos didn’t make it into the backup',null,7000);
  return o;
}

let DT=null,DTs='';
const inApp=()=>!!window.FILES||!!DT?.fs||(typeof isApp==='function'&&isApp());
const deskOK=()=>!inApp()&&!nar.matches,deskItem=it=>inApp()||matchMedia('(max-width:700px) and (pointer:coarse)').matches?'':it('desk','i-screen','Download it to your computer','So it’s always there');
const dkb=document.createElement('button');dkb.id='dkb';dkb.className='btn q';dkb.dataset.a='desk';dkb.textContent='Download it to your computer';document.body.append(dkb);
const deskUI=()=>{dkb.hidden=!deskOK();const t=document.querySelector('.t-desk');if(t)t.hidden=dkb.hidden};deskUI();addEventListener('load',deskUI);addEventListener('resize',deskUI);
async function appIcon(){const im=new Image();im.src='ui/icon.webp';await im.decode();const c=document.createElement('canvas');c.width=c.height=256;const g=c.getContext('2d');g.beginPath();g.roundRect(8,8,240,240,54);g.clip();g.drawImage(im,8,8,240,240);return c.toDataURL('image/png')}
(async()=>{
  if(SOLO&&!window.claude)return;for(let i=0;!window.claude?.use&&i<60;i++)await nap(300);
  try{AST=await window.claude?.use?.('assets')||null}catch{}setTimeout(sweep,8000);
})();
(async()=>{
  if(SOLO&&!window.claude)return;for(let i=0;!window.claude?.use&&i<60;i++)await nap(300);
  try{DT=await window.claude?.use?.('desktop')||null}catch{}
  if(DT?.fs){deskUI();appIcon().then(u=>DT.app.dock.setIcon(u)).catch(e=>console.warn('icon',e));return}
  try{DTs=await DT?.install?.state()||''}catch{}deskUI();
})();
const oneFile=()=>window.ONE?Promise.resolve(window.ONE):new Promise((y,n)=>{const e=document.createElement('script');e.src='one.js';e.onload=()=>window.ONE?y(window.ONE):n(Error('one'));e.onerror=()=>{e.remove();n(Error('one'))};document.head.append(e)});
const appSteps='<ol class="how"><li>Open the Claude desktop app. If you don’t have it, <a href="https://claude.com/download" target="_blank" rel="noopener">download it here</a>.</li><li>Open this calendar there.</li><li>Click “Download” again.</li></ol>';
Object.assign(A,{
  song(v){sgD=v||cur;const g=day(sgD).sg;dlg(`<h2>Song of the day</h2><form data-f="song"><label>Link<input id="sgu" value="${esc(g?.u)}" placeholder="From YouTube, Spotify or anywhere else" inputmode="url" autocomplete="off" maxlength="600"></label><label>Title, if you like<input id="sgx" class="hand" value="${esc(g?.x)}" placeholder="Song and artist" autocomplete="off" maxlength="90"></label><div class="row wrap" style="margin-top:16px"><button class="btn">Save</button><button type="button" class="btn l" data-a="shut">Cancel</button>${g?`<button type="button" class="btn l sp" data-a="nosong">Remove it</button>`:''}</div></form>`);$('#sgu').focus()},
  nosong(){const s=sgD,g=day(s).sg;setDay(s,{sg:null});shut();render();toast('Song removed',()=>setDay(s,{sg:g}))},
  stopsong(){player.hidden=true;player.innerHTML=''},
  phbig(v){phD=v;const p=day(v).ph;dlg(`<div class="phb"><img src="${esc(phSrc(v))}" alt="${esc(p.x||'Photo of the day')}"></div><input id="phx" class="hand" value="${esc(p.x)}" placeholder="Write a caption" aria-label="Caption" maxlength="70" autocomplete="off"><div class="row wrap" style="margin-top:14px"><button class="btn" data-a="phok">Done</button><label class="btn q phch">Change it<input type="file" accept="image/*" data-ph="${v}" aria-label="Choose another photo"></label><button class="btn l sp" data-a="phdel">Remove it</button></div>`,'phd')},
  phok(){phCap();shut()},
  phdel(){const s=phD,p=day(s).ph,im=C[phK(s)]?.img;setDay(s,{ph:null});if(p.a)orphan(p.a);if(im)put(phK(s),{img:null});shut();render();toast('Photo removed',()=>{setDay(s,{ph:p});if(im)put(phK(s),{img:im})})},
  async restore(){
    const o=ed.docs,ph=[];shut();for(const k in o)if(k.startsWith('k-ph-')&&!(SOLO&&!window.claude))ph.push([k.slice(5),o[k]?.img]);else put(k,o[k]);render();
    let bad=0;for(const[s,img]of ph){if(!/^data:image\//.test(img||''))continue;const a=day(s).ph?.a;
      try{if(a&&(await fetch('/_blob/'+a)).ok)continue}catch{}
      try{if(!AST)throw 0;const q=img.indexOf(','),bin=atob(img.slice(q+1)),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);const r=await AST.upload(new Blob([u],{type:'image/jpeg'}),{type:'image/jpeg'});setDay(s,{ph:{a:r.id}})}catch{bad++}}
    render();toast(bad?'Backup restored, but some photos couldn’t be uploaded':'Backup restored');
  },
  desk(){
    const web=!!window.pwaItem&&location.protocol!=='file:',loc=SOLO&&!window.claude,go=web?'<button class="btn q" data-a="inst">Install</button>':DTs==='available'?'<button class="btn q" data-a="dinst">Install</button>':DTs==='installed'&&DT?.install?.open?'<button class="btn q" data-a="dopen">Open it</button>':'';
    side('On your computer',`<h3>As a file</h3><p>One file to keep on your desktop. It opens with a double click, even without internet. It takes along everything you’ve written so far.</p><p style="margin:12px 0"><button class="btn" data-a="dfile">Download the file</button></p><p class="soft">From then on it keeps its own notes: what you write in the file doesn’t come back here. Your writing is inside it, so don’t send it to others.</p>
    <h3>As an app</h3>${web?`<p>Its own window and icon, even without internet. It keeps the same notes as here, on this computer.</p><p style="margin-top:12px">${go}</p>`:loc?'<p>You can do this from the calendar you have inside Claude, where your notes stay in your account. To take along what you wrote here, save a full backup first and load it there.</p><p style="margin-top:12px"><button class="btn q" data-a="backup">Backup</button></p>':`<p>Its own window and icon. It has the same notes as here, and you can see what you write everywhere. It needs internet.</p>${go?`<p style="margin-top:12px">${go}</p>`:appSteps}`}`);
  },
  dinst(){DT.install.request().then(r=>{DTs=r==='installed'?'installed':DTs;if(r==='installed'){shut();toast('It’s being added to your computer’s apps',null,6000)}else if(r!=='cancelled'){DTs='';A.desk()}},()=>{DTs='';A.desk()})},
  dopen(){DT.install.open().catch(()=>toast('It didn’t open. Look for “Doukas Drive 2027” among your apps.',null,6000))},
  async dfile(){
    toast('Preparing the file…',null,60000);
    try{
      const t=await oneFile(),i=t.indexOf('/*SEED*/null'),docs=await allDocs();if(i<0)throw Error('seed');
      const seed=JSON.stringify({at:Date.now(),docs}).replace(/</g,'\\u003c').replace(/\u2028|\u2029/g,' ');
      await give('Doukas Drive 2027.html',new Blob([t.slice(0,i),seed,t.slice(i+12)],{type:'text/html'}));
    }catch(e){console.warn(e);toast('The file couldn’t be prepared. Try again.',null,6000)}
  }
});
