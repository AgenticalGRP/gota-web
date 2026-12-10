// Service worker de la web app de avisos de Gota. Sin caché ni nada de afuera.
//
// El aviso llega cifrado de la PC al servicio de push de Apple y de ahí a este worker. Formato: Declarative Web Push,
// {"web_push":8030,"notification":{"title":…,"navigate":…,"body":…,"lang":…,"silent":…,"tag":…}}.
//  - iOS 18.4+: Safari muestra la notificación declarativa solo; aquí llega con event.notification y no se hace nada
//    (mostrar otra la duplicaría).
//  - iOS 16.4 a 18.3: no hay event.notification; el worker lee el mismo JSON y la muestra él (iOS exige que cada push
//    muestre algo, o revoca el permiso).
// Al tocarla se abre la dirección de «navigate». Si iOS no deja abrirla (p. ej. http:// de la PC), se abre esta web app
// con un enlace: #abrir=<dirección>.

'use strict';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => event.waitUntil(self.clients.claim()));

function leer(event) {
  if (!event.data) return null;
  try {
    const json = event.data.json();
    if (json && json.web_push === 8030 && json.notification && typeof json.notification.title === 'string') return json.notification;
  } catch (e) { /* no era JSON: se muestra como texto */ }
  return { title: 'Gota', body: (function () { try { return event.data.text(); } catch (e) { return ''; } })() };
}

self.addEventListener('push', (event) => {
  if (event.notification) return; // Declarative Web Push (iOS 18.4+): Safari ya la muestra.
  const n = leer(event) || { title: 'Gota' };
  const opciones = {
    body: typeof n.body === 'string' ? n.body : undefined,
    lang: typeof n.lang === 'string' ? n.lang : undefined,
    silent: n.silent === true,
    tag: typeof n.tag === 'string' ? n.tag : undefined,
    icon: 'gota.png',
    data: { navigate: typeof n.navigate === 'string' ? n.navigate : '' },
  };
  event.waitUntil(self.registration.showNotification(n.title || 'Gota', opciones));
});

function enlaceDeLaApp(destino) {
  return new URL('./', self.registration.scope).href + (destino ? '#abrir=' + encodeURIComponent(destino) : '');
}

// Solo direcciones http(s) absolutas; cualquier otra cosa (javascript:, data:, texto roto) se trata como «sin dirección».
function direccion(texto) {
  try {
    const u = new URL(texto, self.registration.scope);
    return u.protocol === 'http:' || u.protocol === 'https:' ? u : null;
  } catch (e) { return null; }
}

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const u = direccion((event.notification.data && event.notification.data.navigate) || '');
  const destino = u ? u.href : '';
  event.waitUntil((async () => {
    if (u && u.origin === self.location.origin) {
      const url = u.href;
      const ventanas = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
      for (const v of ventanas) {
        try { await v.focus(); if ('navigate' in v) await v.navigate(url); return; } catch (e) { /* se abre una nueva */ }
      }
      if (await self.clients.openWindow(url)) return;
    } else if (destino) {
      try { if (await self.clients.openWindow(destino)) return; } catch (e) { /* iOS no la deja abrir */ }
    }
    // Sin dirección o sin poder abrirla: la web app, con el enlace a mano.
    await self.clients.openWindow(enlaceDeLaApp(destino));
  })());
});
