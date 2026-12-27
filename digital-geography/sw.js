// Every deployment gets its own cache. A new version takes over as soon as it is saved. This is safe because the whole book is one file.
const base=self.registration.scope, prefix='bhugol-'+base+'-', key=prefix+'ecec167c3a76732b';
const files=["icon-180.png", "icon-192.png", "icon-512.png", "index.html", "manifest.webmanifest", "student/chapter-1-worksheet.pdf", "student/chapter-10-worksheet.pdf", "student/chapter-11-worksheet.pdf", "student/chapter-12-worksheet.pdf", "student/chapter-13-worksheet.pdf", "student/chapter-14-worksheet.pdf", "student/chapter-2-worksheet.pdf", "student/chapter-3-worksheet.pdf", "student/chapter-4-worksheet.pdf", "student/chapter-5-worksheet.pdf", "student/chapter-6-worksheet.pdf", "student/chapter-7-worksheet.pdf", "student/chapter-8-worksheet.pdf", "student/chapter-9-worksheet.pdf"].map(p=>new URL(p,base).href);
const root=new URL('index.html',base).href;
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const cache=await caches.open(key);
 await cache.addAll(files.map(url=>new Request(url,{cache:'reload'})));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 const names=await caches.keys();
 await Promise.all(names.filter(n=>n.startsWith(prefix)&&n!==key).map(n=>caches.delete(n)));
 await self.clients.claim()
})()));
self.addEventListener('fetch',e=>{
 if(e.request.method!=='GET')return;
 const url=new URL(e.request.url);url.search='';url.hash='';
 const target=url.href===base?root:url.href;
 if(!files.includes(target))return;
 e.respondWith((async()=>{
  const cache=await caches.open(key);
  const hit=await cache.match(target);
  if(hit)return hit;
  const result=await fetch(e.request);
  if(result.ok&&result.status===200)await cache.put(target,result.clone()).catch(()=>{});
  return result
 })())
});
