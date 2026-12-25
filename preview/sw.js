// Always try the newest version first; use the saved copy when offline or the connection is slow.
var CACHE = "scoring-preview";
self.addEventListener("install", function(e){
  e.waitUntil(caches.open(CACHE).then(function(c){ return c.add(new Request("./", {cache:"reload"})); }).then(function(){ return self.skipWaiting(); }));
});
self.addEventListener("activate", function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener("fetch", function(e){
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  var key = e.request.mode === "navigate" ? "./" : e.request;
  var fresh = fetch(e.request, {cache:"no-cache"}).then(function(r){
    if(r.ok){ var copy = r.clone(); caches.open(CACHE).then(function(c){ c.put(key, copy); }); }
    return r;
  });
  e.respondWith(caches.open(CACHE).then(function(c){ return c.match(key); }).then(function(saved){
    if(!saved) return fresh;
    return Promise.race([fresh.catch(function(){ return saved; }), new Promise(function(ok){ setTimeout(function(){ ok(saved); }, 3000); })]);
  }));
});
