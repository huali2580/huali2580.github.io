/* 風的筆記 PWA：掛 manifest + theme-color + 註冊 service worker */
(function () {
  var head = document.head;
  if (!document.querySelector('link[rel="manifest"]')) {
    var link = document.createElement('link');
    link.rel = 'manifest'; link.href = '/manifest.json';
    head.appendChild(link);
  }
  if (!document.querySelector('meta[name="theme-color"]')) {
    var meta = document.createElement('meta');
    meta.name = 'theme-color'; meta.content = '#92400E';
    head.appendChild(meta);
  }
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('/sw.js').catch(function () {});
    });
  }
})();
