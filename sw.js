const V='wabenwerk-v81',DATA='wabenwerk-data',CORE=['./','index.html','manifest.json','icons/favicon.svg','icons/favicon.ico','icons/favicon-32.png','icons/apple-touch-icon.png','icons/icon-192.png','icons/icon-512.png','icons/icon-maskable-192.png','icons/icon-maskable-512.png','zargo-brand/tokens/tokens.css','zargo-brand/tokens/fonts.css','zargo-brand/fonts/Inter-Variable.woff2','zargo-brand/fonts/Sora-Variable.woff2','zargo-brand/logo/zargo-logo-light.svg','zargo-brand/logo/zargo-logo-dark.svg','zargo-brand/logo/svg/zargo-logo-einfarbig-schwarz.svg','zargo-greeting/greeting-card.css?v=81','zargo-greeting/greeting-card.js?v=81','img/honey-comb.webp','img/zargo-beute.webp','img/zargo-biene.webp','img/honigglas-leer.webp','img/honigglas-halbvoll.webp','img/honigglas-voll.webp','vendor/qrcode.js','vendor/jsQR.js','vendor/leaflet.js','vendor/leaflet.css'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(CORE)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==V&&x!==DATA).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;
 if(e.request.mode==='navigate'){const sp=new URL(self.registration.scope).pathname,pa=new URL(e.request.url).pathname;
  if(pa!==sp&&pa!==sp+'index.html'){e.respondWith(fetch(e.request).catch(()=>caches.match(e.request)));return}
  e.respondWith(fetch(e.request).then(r=>{caches.open(V).then(c=>c.put('index.html',r.clone()));return r}).catch(()=>caches.match('index.html')));return}
 e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});

/* ---------- Erinnerungen ---------- */
const heute=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
async function pruefen(force){
 const c=await caches.open(DATA),r=await c.match('termine.json');if(!r)return;
 const data=await r.json();if(data.mode!=='notify')return;
 const n=await c.match('notified.json'),done=n?await n.json():{},t=heute();
 const due=data.items.filter(i=>i.d<=t&&!done[i.id]);
 if(!due.length)return;
 const base=data.base||self.registration.scope;
 const opt={icon:base+'icons/icon-192.png',badge:base+'icons/favicon-32.png',tag:'wabenwerk-termine',renotify:true};
 if(due.length===1){const i=due[0];await self.registration.showNotification('🐝 '+i.t,{...opt,body:(i.v?i.v+' · ':'')+(i.d<t?(n=>`seit ${n} ${n===1?'Tag':'Tagen'} fällig`)(Math.round((new Date(t)-new Date(i.d))/864e5)):'heute dran'),data:{url:base+(i.vid?'#/volk/'+i.vid:'#/')}})}
 else await self.registration.showNotification(`🐝 ${due.length} Dinge stehen an`,{...opt,body:due.slice(0,4).map(i=>i.t+(i.v?' – '+i.v:'')).join('\n')+(due.length>4?'\n…':''),data:{url:base+'#/'}});
 due.forEach(i=>done[i.id]=t);
 const alt=(+t.slice(0,4)-1)+t.slice(4);for(const k in done)if(done[k]<alt)delete done[k];
 await c.put('notified.json',new Response(JSON.stringify(done),{headers:{'content-type':'application/json'}}));
}
self.addEventListener('periodicsync',e=>{if(e.tag==='wabenwerk-termine')e.waitUntil(pruefen())});
self.addEventListener('message',e=>{if(e.data==='pruefen')e.waitUntil(pruefen())});
self.addEventListener('notificationclick',e=>{e.notification.close();const url=e.notification.data?.url||self.registration.scope;
 e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(ws=>{for(const w of ws){if('focus' in w){w.navigate?.(url);return w.focus()}}return clients.openWindow(url)}))});
