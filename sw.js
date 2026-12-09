const C="mandisetu-v3",F=["./"].concat(["index","sell","prices","together","buyers","orders"].map(p=>p+".html"),["css/styles.css","js/calc.js","js/data.js","js/i18n.js","js/app.js","js/ui.js","js/more.js","icon.svg"],["hero","mandi","route","fpo","buyer","order"].map(n=>"assets/"+n+".svg"));
self.addEventListener("install",e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F))));
self.addEventListener("activate",e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!=C).map(x=>caches.delete(x))))));
self.addEventListener("fetch",e=>{const u=new URL(e.request.url);if(e.request.method!="GET"||u.origin!=location.origin)return;e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
