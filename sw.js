// Recibe avisos con F cerrada (iPhone con F en el inicio, y computadora). No guarda páginas.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));
self.addEventListener('push', (e) => {
  const d = e.data?.json() ?? {}, fuerte = d.tipo === 'llamada' || d.tipo === 'emergencia';
  e.waitUntil(self.registration.showNotification(d.titulo || 'F', { body: d.texto || '', icon: './icono-192.png', badge: './icono-192.png', lang: 'es',
    tag: fuerte || d.tipo === 'bien' ? (d.tipo === 'llamada' ? 'llamada' : 'emergencia') : 'f-' + d.id, renotify: true, requireInteraction: fuerte, vibrate: fuerte ? [700, 300, 700, 300, 700] : [200], data: { tipo: d.tipo } }));
});
self.addEventListener('notificationclick', (e) => {
  e.notification.close(); const tipo = e.notification.data?.tipo ?? '';
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((l) => {
    const c = l[0]; if (c) { c.postMessage({ abrir: tipo }); return c.focus(); }
    return self.clients.openWindow('./?aviso=' + encodeURIComponent(tipo));
  }));
});
