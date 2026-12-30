/* AMAQ ONE web: keeps every file of the app on the phone so it opens without internet. */
'use strict';
const CACHE = 'amaq-one-16af4f715a';
const FILES = [
  "./",
  "css/app.css",
  "fonts/Inter-Bold.otf",
  "fonts/Inter-Medium.otf",
  "fonts/Inter-Regular.otf",
  "fonts/Inter-SemiBold.otf",
  "fonts/LiberationSerif-Regular.ttf",
  "img/icon-180.png",
  "img/icon-192.png",
  "img/icon-512.png",
  "img/official.png",
  "img/one.png",
  "img/po-logo.png",
  "img/title.png",
  "index.html",
  "js/attendance.js",
  "js/books.js",
  "js/calc.js",
  "js/camera.js",
  "js/core.js",
  "js/editor.js",
  "js/forms.js",
  "js/home.js",
  "js/manpower.js",
  "js/receiving.js",
  "js/refresh.js",
  "js/search.js",
  "js/settings.js",
  "js/signatures.js",
  "js/snags.js",
  "js/todo.js",
  "manifest.webmanifest",
  "vendor/jspdf.umd.min.js",
  "vendor/jszip.min.js",
  "vendor/pdf.min.mjs",
  "vendor/pdf.worker.min.mjs",
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('amaq-one-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(r, copy)); }
    return res;
  }).catch(() => r.mode === 'navigate' ? caches.match('./index.html') : Response.error())));
});
