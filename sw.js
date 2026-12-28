// Always shows the newest version; falls back to a saved copy with no signal.
// The events app shares this web address, so only this app's own caches are ever deleted.
const C='mealprep-1',CORE=["./","index.html","recipes.js","manifest.json","img/logo-farm-black.svg","img/logo-farm-white.svg","img/icon-192.png","fonts/barlow-400.woff2","fonts/barlow-500.woff2","fonts/barlow-600.woff2","fonts/caveat-600.woff2","fonts/caveat-700.woff2","fonts/zilla-slab-600.woff2","fonts/zilla-slab-700.woff2"];
addEventListener('install',e=>{skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(CORE)))});
addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k.startsWith('mealprep-')&&k!==C)await caches.delete(k);await clients.claim()})()));
addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const q=r.mode==='navigate'?await fetch(r):await fetch(r,{cache:'no-cache'});if(q.ok)e.waitUntil(c.put(r,q.clone()));return q}
    catch{return await c.match(r,{ignoreSearch:true})||(r.mode==='navigate'&&await c.match('./'))||Response.error()}
  })());
});
