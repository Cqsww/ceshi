/* Airs · 极简 Service Worker
   作用：1) 让网页可安装到桌面（Chromium 要求有带 fetch 处理器的 SW）
        2) 手机上发真正的系统通知（showNotification）
   用法：和 index.html 放同一目录、同一 https 站点即可，页面会自动注册。 */
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
/* 直通请求：不缓存、不改写，只让浏览器认可"可安装" */
self.addEventListener('fetch', function(e){ });
self.addEventListener('notificationclick', function(e){
  e.notification.close();
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(cs){
    for (var i=0;i<cs.length;i++){ if(cs[i].focus) return cs[i].focus(); }
    if(self.clients.openWindow) return self.clients.openWindow('./');
  }));
});
