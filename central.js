/* Languway-English: connection points for the central LANGUWAY platform (INACTIVE until configured).
   Nothing in this file talks to any server while LW_CENTRAL.enabled is false.
   Fill the empty values ONLY with the official settings of the central project. Never put a service_role key here.
   Rules built in:
   - the site id keeps this site's data separate from German / Spanish / French;
   - statistics and error reports are sent only after the visitor consented to "Anonymous statistics",
     and contain no name, username, e-mail, password or exact location;
   - if the central service is down, the course keeps working (every call is wrapped and ignored on failure). */
window.LW_CENTRAL=Object.assign({enabled:false,siteId:'english',supabaseUrl:'',anonKey:'',statsEndpoint:'',errorEndpoint:'',vapidPublicKey:''},window.LW_CENTRAL||{});
(function(){
const C=()=>window.LW_CENTRAL,can=ep=>C().enabled&&C()[ep]&&window.LWC&&LWC.ok('stats');
const scrub=t=>String(t||'').replace(/[\w.+-]+@[\w.-]+\.\w+/g,'[email]').replace(/\b(eyJ[\w-]{10,}|sb_[\w-]{10,}|[A-Za-z0-9_-]{32,})\b/g,'[key]').replace(/\d{6,}/g,'[n]').slice(0,200);
const dev=()=>/Mobi|Android|iPhone/i.test(navigator.userAgent)?'mobile':'desktop';
const send=(ep,body)=>{try{const u=C()[ep];const d=JSON.stringify(Object.assign({site:C().siteId,day:new Date().toISOString().slice(0,10),dev:dev()},body));if(navigator.sendBeacon)navigator.sendBeacon(u,new Blob([d],{type:'application/json'}));else fetch(u,{method:'POST',body:d,keepalive:true,headers:{'Content-Type':'application/json'}}).catch(()=>{})}catch(e){}};
const OK_EV=new Set(['app_open','lesson_done','unit_test','level_exam','placement_done','workbook_done']);
window.LWX={
 track(ev,p){try{if(!OK_EV.has(ev)||!can('statsEndpoint'))return;send('statsEndpoint',{ev,lv:p&&p.lv|0})}catch(e){}},
 error(m,src){try{if(!can('errorEndpoint'))return;send('errorEndpoint',{msg:scrub(m),src:scrub(src)})}catch(e){}},
 notifySupported:()=>'Notification' in window,
 async notifyOn(){if(!LWX.notifySupported())return'unsupported';if(!LWC.ok('notify')){LWC.open('custom');return'needs-consent'}const p=await Notification.requestPermission();return p},
 async showReminder(test){try{if(!LWX.notifySupported()||Notification.permission!=='granted')return false;const reg=navigator.serviceWorker&&await navigator.serviceWorker.getRegistration();const o={body:test?'This is a test reminder.':'Time for a short lesson.',icon:'icon-192.png',tag:'lw-reminder',silent:false};if(reg&&reg.showNotification)await reg.showNotification('Languway-English',o);else new Notification('Languway-English',o);return true}catch(e){return false}},
 /* reminders fire while the app is open (or its tab stays in the background); true background push needs the central push service */
 schedule(){clearTimeout(LWX._t);try{const t=localStorage.getItem('ef_rt');if(!t||!LWC.ok('notify')||!LWX.notifySupported()||Notification.permission!=='granted')return;const[h,m]=t.split(':').map(Number),n=new Date(),d=new Date(n.getFullYear(),n.getMonth(),n.getDate(),h,m,0);if(d<=n)d.setDate(d.getDate()+1);LWX._t=setTimeout(()=>{LWX.showReminder(false);LWX.schedule()},Math.min(d-n,2147e6))}catch(e){}}
};
window.addEventListener('error',e=>LWX.error(e.message,(e.filename||'').split('/').pop()+':'+e.lineno));
window.addEventListener('unhandledrejection',e=>LWX.error('promise: '+(e.reason&&e.reason.message||e.reason),''));
document.addEventListener('lwconsent',()=>LWX.schedule());
setTimeout(()=>{LWX.track('app_open');LWX.schedule()},3000);
})();
