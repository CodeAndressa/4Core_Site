// 4Core: service worker desligado em 11/12/2026.
// O cache antigo mostrava a versão velha do site depois de cada publicação.
// Este arquivo existe só para limpar o cache e remover o worker de quem já tinha.
self.addEventListener('install', () => self.skipWaiting())
self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      for (const chave of await caches.keys()) await caches.delete(chave)
      await self.registration.unregister()
    })()
  )
})
