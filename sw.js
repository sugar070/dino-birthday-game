/* 小恐龍跑酷（顗婷生日特別版）離線快取
   第一次有網路打開時，把遊戲頁面和照片存進裝置，之後沒網路也能玩。
   改版時把 CACHE_NAME 版本號 +1，舊快取會自動清掉，存檔（localStorage）不受影響。 */
"use strict";
var CACHE_NAME = "dino-birthday-v1";
var BASE = new URL("./", self.location.href).href;
var CORE_FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-192.png", "./icon-512.png"];
var PHOTO_FILES = ["birthday_assets/photo-001.jpg", "birthday_assets/photo-002.jpg", "birthday_assets/photo-003.jpg", "birthday_assets/photo-004.jpg", "birthday_assets/photo-005.jpg", "birthday_assets/photo-006.jpg", "birthday_assets/photo-007.jpg", "birthday_assets/photo-008.jpg", "birthday_assets/photo-009.jpg", "birthday_assets/photo-010.jpg", "birthday_assets/photo-011.jpg", "birthday_assets/photo-012.jpg", "birthday_assets/photo-013.jpg", "birthday_assets/photo-014.jpg", "birthday_assets/photo-015.jpg", "birthday_assets/photo-016.jpg", "birthday_assets/photo-017.jpg", "birthday_assets/photo-018.jpg", "birthday_assets/photo-019.jpg", "birthday_assets/photo-020.jpg", "birthday_assets/photo-021.jpg", "birthday_assets/photo-022.jpg", "birthday_assets/photo-023.jpg", "birthday_assets/photo-024.jpg", "birthday_assets/photo-025.jpg", "birthday_assets/photo-026.jpg", "birthday_assets/photo-027.jpg", "birthday_assets/photo-028.jpg", "birthday_assets/photo-029.jpg", "birthday_assets/photo-030.jpg", "birthday_assets/photo-031.jpg", "birthday_assets/photo-032.jpg", "birthday_assets/photo-033.jpg", "birthday_assets/photo-034.jpg", "birthday_assets/photo-035.jpg", "birthday_assets/photo-036.jpg", "birthday_assets/photo-037.jpg", "birthday_assets/photo-038.jpg", "birthday_assets/photo-039.jpg", "birthday_assets/photo-040.jpg", "birthday_assets/photo-041.jpg", "birthday_assets/photo-042.jpg", "birthday_assets/photo-043.jpg", "birthday_assets/photo-044.jpg", "birthday_assets/photo-045.jpg", "birthday_assets/photo-046.jpg", "birthday_assets/photo-047.jpg", "birthday_assets/photo-048.jpg", "birthday_assets/photo-049.jpg", "birthday_assets/photo-050.jpg", "birthday_assets/photo-051.jpg", "birthday_assets/photo-052.jpg", "birthday_assets/photo-053.jpg", "birthday_assets/photo-054.jpg", "birthday_assets/photo-055.jpg", "birthday_assets/photo-056.jpg", "birthday_assets/photo-057.jpg", "birthday_assets/photo-058.jpg", "birthday_assets/photo-059.jpg", "birthday_assets/photo-060.jpg", "birthday_assets/photo-061.jpg", "birthday_assets/photo-062.jpg", "birthday_assets/photo-063.jpg", "birthday_assets/photo-064.jpg", "birthday_assets/photo-065.jpg", "birthday_assets/photo-066.jpg", "birthday_assets/photo-067.jpg", "birthday_assets/photo-068.jpg", "birthday_assets/photo-069.jpg", "birthday_assets/photo-070.jpg", "birthday_assets/photo-071.jpg", "birthday_assets/photo-072.jpg", "birthday_assets/photo-073.jpg", "birthday_assets/photo-074.jpg", "birthday_assets/photo-075.jpg", "birthday_assets/photo-076.jpg", "birthday_assets/photo-077.jpg", "birthday_assets/photo-078.jpg", "birthday_assets/photo-079.jpg", "birthday_assets/photo-080.jpg", "birthday_assets/photo-081.jpg", "birthday_assets/photo-082.jpg", "birthday_assets/photo-083.jpg", "birthday_assets/photo-084.jpg", "birthday_assets/photo-085.jpg", "birthday_assets/photo-086.jpg", "birthday_assets/photo-087.jpg", "birthday_assets/photo-088.jpg", "birthday_assets/photo-089.jpg", "birthday_assets/photo-090.jpg", "birthday_assets/photo-091.jpg", "birthday_assets/photo-092.jpg", "birthday_assets/photo-093.jpg", "birthday_assets/photo-094.jpg", "birthday_assets/photo-095.jpg", "birthday_assets/photo-096.jpg", "birthday_assets/photo-097.jpg", "birthday_assets/photo-098.jpg", "birthday_assets/photo-099.jpg", "birthday_assets/photo-100.jpg", "birthday_assets/photo-101.jpg", "birthday_assets/photo-102.jpg", "birthday_assets/photo-103.jpg", "birthday_assets/photo-104.jpg", "birthday_assets/photo-105.jpg", "birthday_assets/photo-106.jpg", "birthday_assets/photo-107.jpg", "birthday_assets/photo-108.jpg", "birthday_assets/photo-109.jpg", "birthday_assets/photo-110.jpg", "birthday_assets/photo-111.jpg", "birthday_assets/photo-112.jpg", "birthday_assets/photo-113.jpg"];

function putInCache(request, response) {
  if (!response || response.status !== 200) return;
  var copy = response.clone();
  caches.open(CACHE_NAME).then(function (cache) { return cache.put(request, copy); }).catch(function () {});
}
function precacheOne(cache, url) {
  return fetch(url, { cache: "reload", credentials: "same-origin" })
    .then(function (res) { if (res && res.ok) return cache.put(url, res); })
    .catch(function () {});
}
self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE_NAME).then(function (cache) {
      return Promise.all(CORE_FILES.map(function (f) { return precacheOne(cache, new URL(f, BASE).href); }));
    }).then(function () { return self.skipWaiting(); })
  );
});
function precachePhotosInBackground() {
  /* 先探測照片資料夾在不在（單檔版照片已內嵌在 index.html，就跳過） */
  return fetch(BASE + PHOTO_FILES[0], { method: "HEAD", cache: "no-store" })
    .then(function (res) {
      if (!res.ok) return;
      var urls = PHOTO_FILES.map(function (f) { return BASE + f; });
      return caches.open(CACHE_NAME).then(function (cache) {
        var i = 0;
        function batch() {
          var jobs = [];
          for (var k = 0; k < 6 && i < urls.length; k++, i++) {
            (function (url) {
              jobs.push(cache.match(url, { ignoreSearch: true }).then(function (hit) {
                if (!hit) return cache.add(url).catch(function () {});
              }).catch(function () {}));
            })(urls[i]);
          }
          if (!jobs.length) return Promise.resolve();
          return Promise.all(jobs).then(batch);
        }
        return batch();
      });
    }).catch(function () {});
}
self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys().then(function (names) {
      return Promise.all(names.map(function (name) {
        if (name.indexOf("dino-birthday-") === 0 && name !== CACHE_NAME) return caches.delete(name);
      }));
    }).then(function () { return self.clients.claim(); })
    .then(function () { return precachePhotosInBackground(); })
    .then(function () {
      return self.clients.matchAll().then(function (clients) {
        clients.forEach(function (c) { c.postMessage({ type: "OFFLINE_READY" }); });
      });
    })
  );
});
self.addEventListener("message", function (event) {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});
self.addEventListener("fetch", function (event) {
  var req = event.request;
  if (req.method !== "GET") return;
  var url;
  try { url = new URL(req.url); } catch (e) { return; }
  if (url.origin !== self.location.origin) return;
  if (req.mode === "navigate") {
    /* 有網路先抓最新版並更新快取，沒網路用快取的那份 */
    event.respondWith(
      fetch(req.url, { cache: "no-cache", credentials: "same-origin" })
        .then(function (res) {
          putInCache(BASE, res); putInCache(BASE + "index.html", res);
          return res;
        })
        .catch(function () {
          return caches.match(BASE + "index.html", { ignoreSearch: true }).then(function (hit) {
            if (hit) return hit;
            return new Response(
              "<!doctype html><meta charset=utf-8><title>生日小恐龍</title>" +
              "<p style='font-family:sans-serif;text-align:center;margin-top:20vh'>" +
              "📴 現在沒有網路，遊戲還沒存到這台裝置。<br>連上網路打開一次，之後就能離線玩了。</p>",
              { status: 503, headers: { "Content-Type": "text/html; charset=utf-8" } });
          });
        })
    );
    return;
  }
  /* 素材：先給快取（離線也能開），背景更新 */
  event.respondWith(
    caches.match(req, { ignoreSearch: true }).then(function (hit) {
      var network = fetch(req).then(function (res) { putInCache(req, res); return res; })
        .catch(function () { return hit; });
      return hit || network;
    })
  );
});
