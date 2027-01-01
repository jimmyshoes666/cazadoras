// Primero la red (para recibir mejoras); sin conexión, la copia guardada.
const CACHE = 'cazadoras-v11';
const FICHEROS = ['.', 'index.html', 'estilos.css', 'manifest.webmanifest', 'icono.svg',
  'js/niveles.js', 'js/progreso.js', 'js/personajes.js', 'js/disenos.js', 'js/contenido.js', 'js/siluetas.js', 'js/parejas.js', 'js/palabras.js',
  'js/sumas.js', 'js/leer.js', 'js/luces.js', 'js/batalla.js', 'js/demonios.js', 'js/pruebas.js', 'js/app.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHEROS))));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => {
    const copia = r.clone();
    if (r.ok) caches.open(CACHE).then(c => c.put(e.request, copia));
    return r;
  }).catch(() => caches.match(e.request)));
});
