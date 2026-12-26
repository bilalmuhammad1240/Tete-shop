const C='ts-v25',IMG='ts-img';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.json'])).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C&&x!=IMG).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);
 if(u.hostname.endsWith('.supabase.co')&&u.pathname.startsWith('/storage/v1/object/public/fotos/')){e.respondWith(caches.open(IMG).then(async c=>{const m=await c.match(r);if(m)return m;try{const f=await fetch(r);if(f&&(f.ok||f.type=='opaque')){c.put(r,f.clone());c.keys().then(k=>{if(k.length>150)c.delete(k[0])})}return f}catch(x){return m||Response.error()}}));return}
 if(u.origin!=location.origin)return;
 e.respondWith(fetch(r).then(x=>{const y=x.clone();caches.open(C).then(c=>c.put(r,y));return x}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=e.notification.data?.u||'./';e.waitUntil(clients.matchAll({type:'window',includeUncontrolled:true}).then(l=>l.length?l[0].focus():clients.openWindow(u)))});
