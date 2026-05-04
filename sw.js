const CACHE_NAME = 'ammar-survey-no-icon-v1';
const FILES_TO_CACHE = [
  './',
  './index.html',
  './p1_survey.html',
  './p2_stakeout.html',
  './p3_db_manager.html',
  './p4_smart_search.html',
  './p4_session_manager.html',
  './manifest.json',
  './xlsx.full.min.js' 
  // تم حذف الأيقونة من هنا لضمان استمرارية الكود
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((response) => {
      return response || fetch(event.request);
    })
  );
});