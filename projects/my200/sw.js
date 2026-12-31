const cacheName='miraz-my200-v12'
const root=self.registration.scope
const urls=['./','index.html','app.webmanifest','style.css','studio.js','devices.js','data.js','Lora_400Regular.ttf','DMSans_400Regular.ttf','DMSans_700Bold.ttf','icon192.png','icon512.png','maskable.png','qr.svg','walden.webp','speaking.webp','../english/lab.svg'].map(x=>new URL(x,root).href)
self.addEventListener('install',e=>e.waitUntil(caches.open(cacheName).then(c=>c.addAll(urls.map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())))
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('miraz-my200-')&&k!==cacheName).map(k=>caches.delete(k)))).then(()=>self.clients.claim())))
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);url.search=''
 if(e.request.method!=='GET'||!urls.includes(url.href))return
 e.respondWith((async()=>{
  const cache=await caches.open(cacheName)
  try{const r=await fetch(e.request,{cache:'no-cache'});if(r.ok)await cache.put(url.href,r.clone());if(r.status<500)return r}catch{}
  return (await cache.match(url.href))||Response.error()
 })())
})
