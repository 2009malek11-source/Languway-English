/* Languway-English: consent manager (loaded first).
   - Stores the visitor's choice (necessary / external services / anonymous stats / reminders) in this browser only.
   - Blocks every request to a third-party service until the visitor allows "external services".
     Blocked features simply fall back to the offline version (offline dictionary, local checks).
   - Children under 13 can never enable external services (see age.js: window.__kid).
   No cookies are set by this site. Nothing is sent anywhere by this file. */
(function(){
const KEY='lw_consent_v1',EXT=/(^|\.)(mymemory\.translated\.net|languagetool\.org|dictionaryapi\.dev|wikipedia\.org|wikimedia\.org|youtube-nocookie\.com|youtube\.com)$/i;
const DEF={v:1,ext:false,stats:false,notify:false,ts:0,set:false};
let C=Object.assign({},DEF);try{const s=JSON.parse(localStorage.getItem(KEY)||'null');if(s&&s.v==1)C=Object.assign({},DEF,s)}catch(e){}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(C))}catch(e){}};
const LWC=window.LWC={
 get:()=>Object.assign({},C),
 ok:k=>k=='ext'?(C.ext&&!window.__kid):!!C[k],
 set(o){Object.assign(C,o,{set:true,ts:Date.now()});if(window.__kid)C.ext=false;save();document.dispatchEvent(new CustomEvent('lwconsent',{detail:C}))},
 hasChoice:()=>!!C.set,
 allowExt(){LWC.set({ext:true});LWC.close();if(typeof draw=='function')try{draw()}catch(e){}},
 close(){const b=document.getElementById('lwc');if(b)b.remove()},
 open(mode){LWC.close();const kid=!!window.__kid,
  b=document.createElement('div');b.id='lwc';b.setAttribute('role','dialog');b.setAttribute('aria-label','Privacy and cookie choices');
  const toggles=`<div class=lwc__t><label><input type=checkbox id=lwc-ext ${C.ext&&!kid?'checked':''} ${kid?'disabled':''}><span><b>External services</b><small>Translation of new words, dictionary, writing check, word photos and videos. Your word or text is sent to the provider you use. ${kid?'Not available for children under 13.':''}</small></span></label><label><input type=checkbox id=lwc-stats ${C.stats?'checked':''}><span><b>Anonymous statistics</b><small>Counts such as lessons finished, with no name and no exact location. Not active yet.</small></span></label><label><input type=checkbox id=lwc-notify ${C.notify?'checked':''}><span><b>Study reminders</b><small>Lets you turn on reminders. The browser still asks you before it shows any.</small></span></label></div>`;
  b.innerHTML=`<div class=lwc__c><h2>Your privacy choices</h2><p>Languway-English works without cookies. Essential storage keeps your progress on this device. Everything else is optional and off until you choose. <a href="privacy.html" target=_blank rel=noopener>Privacy policy</a> · <a href="cookies.html" target=_blank rel=noopener>Cookies</a></p>${mode=='custom'||C.set&&mode!='first'?toggles:''}<div class=lwc__b>${mode=='custom'||C.set&&mode!='first'?'<button type=button class=lwc__btn id=lwc-save>Save my choices</button>':'<button type=button class=lwc__btn id=lwc-all>Accept all</button><button type=button class=lwc__btn id=lwc-none>Reject non-essential</button><button type=button class=lwc__btn id=lwc-cust>Customize</button>'}${C.set?'<button type=button class=lwc__btn id=lwc-x>Close</button>':''}</div></div>`;
  document.body.appendChild(b);
  const $=i=>b.querySelector(i);
  if($('#lwc-all'))$('#lwc-all').onclick=()=>{LWC.set({ext:!kid,stats:true,notify:true});LWC.close();if(typeof draw=='function')try{draw()}catch(e){}};
  if($('#lwc-none'))$('#lwc-none').onclick=()=>{LWC.set({ext:false,stats:false,notify:false});LWC.close();if(typeof draw=='function')try{draw()}catch(e){}};
  if($('#lwc-cust'))$('#lwc-cust').onclick=()=>LWC.open('custom');
  if($('#lwc-save'))$('#lwc-save').onclick=()=>{LWC.set({ext:$('#lwc-ext').checked&&!kid,stats:$('#lwc-stats').checked,notify:$('#lwc-notify').checked});LWC.close();if(typeof draw=='function')try{draw()}catch(e){}};
  if($('#lwc-x'))$('#lwc-x').onclick=LWC.close;
  const f=b.querySelector('button');if(f&&mode)f.focus()},
 /* a feature needs an external service: ask once, politely, without blocking the page */
 ask(){if(document.getElementById('lwc')||document.getElementById('lwc-ask')||window.__kid)return;if(LWC.ask.t&&Date.now()-LWC.ask.t<60000)return;LWC.ask.t=Date.now();
  const b=document.createElement('div');b.id='lwc-ask';b.setAttribute('role','alertdialog');b.innerHTML=`<p>This feature needs an external service (translation, dictionary, writing check or photos). Allow it? Your word or text is sent to that service only when you use the feature. <a href="privacy.html" target=_blank rel=noopener>Details</a></p><div class=lwc__b><button type=button class=lwc__btn id=lwa-y>Allow</button><button type=button class=lwc__btn id=lwa-n>Not now</button></div>`;
  document.body.appendChild(b);b.querySelector('#lwa-y').onclick=()=>{b.remove();LWC.allowExt()};b.querySelector('#lwa-n').onclick=()=>b.remove()}
};
/* gate third-party requests */
const nf=window.fetch&&window.fetch.bind(window);
if(nf)window.fetch=function(u,o){try{const url=new URL(typeof u=='string'?u:(u&&u.url)||'',location.href);if(url.origin!==location.origin&&EXT.test(url.hostname)&&!LWC.ok('ext')){LWC.ask();return Promise.reject(new TypeError('External services are off. Allow them in Privacy and cookies.'))}}catch(e){}return nf(u,o)};
/* first visit: show the banner after the intro */
const first=()=>{if(!C.set)LWC.open('first')};
if(document.readyState!='loading')setTimeout(first,5200);else document.addEventListener('DOMContentLoaded',()=>setTimeout(first,5200));
})();
