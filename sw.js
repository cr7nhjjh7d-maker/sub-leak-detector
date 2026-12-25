/* Service Worker — 구독 누수 탐지기 & 해지 방어 계산기 (같은 출처 정적 파일만 캐시, 외부 요청 없음) */
'use strict';
var VERSION = 'sld-pwa-20261226w';
/* 캐시 이름 앞머리: 이 앱(sld-pwa-) + 교체 전 v2 후보(slg-pwa-) 정리 대상 */
var CACHE_PREFIXES = ['sld-pwa-', 'slg-pwa-'];
var PRECACHE = ['./', './index.html', './manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './og-image.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(caches.open(VERSION).then(function (c) {
    return Promise.all(PRECACHE.map(function (u) {
      return c.add(new Request(u, { cache: 'reload' })).catch(function () {});
    }));
  }).then(function () { return self.skipWaiting(); }));
});

self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) {
    return Promise.all(ks.filter(function (k) {
      var mine = CACHE_PREFIXES.some(function (p) { return k.indexOf(p) === 0; });
      return mine && k !== VERSION;
    }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});

function cachePut(req, r) {
  try {
    if (r && r.ok) { var cp = r.clone(); caches.open(VERSION).then(function (c) { c.put(req, cp); }); }
  } catch (err) {}
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (!req || req.method !== 'GET') return;
  var url;
  try { url = new URL(req.url); } catch (err) { return; }
  if (url.origin !== self.location.origin) return;

  if (req.mode === 'navigate') {
    e.respondWith(fetch(req).then(function (r) {
      cachePut(req, r);
      return r;
    }).catch(function () {
      return caches.open(VERSION).then(function (c) {
        return c.match('./index.html').then(function (m) { return m || c.match('./'); });
      });
    }));
    return;
  }

  e.respondWith(caches.open(VERSION).then(function (c) {
    return c.match(req).then(function (hit) {
      if (hit) return hit;
      return fetch(req).then(function (r) {
        cachePut(req, r);
        return r;
      }).catch(function () { return c.match('./index.html'); });
    });
  }));
});
