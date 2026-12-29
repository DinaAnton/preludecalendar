/* Install to the home screen and offline use */
let askIn=null;
const isApp=()=>matchMedia('(display-mode:standalone)').matches||navigator.standalone===true,isIOS=/iP(hone|ad|od)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
addEventListener('beforeinstallprompt',e=>{e.preventDefault();askIn=e});addEventListener('appinstalled',()=>{askIn=null});
if('serviceWorker'in navigator&&window.isSecureContext&&location.protocol!=='file:')addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(e=>console.warn('sw',e)));
window.pwaItem=it=>isApp()||location.protocol==='file:'?'':it('inst','i-screen','Add it to your home screen','So it opens like an app');
A.inst=async()=>{
  if(askIn){const e=askIn;askIn=null;shut();e.prompt();return}
  side('On your home screen',isIOS?'<ol class="how"><li>Open this page in Safari.</li><li>Tap the Share button, the square with an arrow.</li><li>Choose “Add to Home Screen”.</li></ol><p class="soft">From then on, open it from the icon. The app keeps its own writing, separate from Safari.</p>':'<ol class="how"><li>Open the browser menu, the three dots.</li><li>Choose “Install app” or “Add to Home screen”.</li></ol>');
};
/* Ask the browser to keep what is written here, even when the device runs low on space */
if(navigator.storage?.persist)document.addEventListener('input',()=>navigator.storage.persisted().then(p=>p||navigator.storage.persist()).catch(()=>{}),{once:true});
