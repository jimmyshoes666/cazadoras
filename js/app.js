const app = document.getElementById('app');
const puntos = premio => premio.niveles
  .map((_, i) => `<span class="${i < Progreso.hechas(premio.id) ? 'hecho' : ''}">★</span>`).join('');

const CASA = '<button class="volver casa" aria-label="Inicio">🏠</button>';
const alInicio = () => app.querySelector('.casa').onclick = () => inicio();

function inicio() {
  const nivel = PREMIOS.reduce((n, p) => n + Progreso.hechas(p.id), 0) + 1;
  // Concert poster: Luna in front, the two locked hunters as shadows behind.
  app.innerHTML = `<header class="rotulo"><h1>CAZADORAS</h1><p>DE DEMONIOS</p></header>
    <div class="cartel">
      <div class="foco"></div><div class="foco"></div><div class="foco"></div>
      <div class="acecho"><i></i><i></i></div>
      <div class="detras">${SILUETAS.chispa}</div><div class="detras">${SILUETAS.kiwi}</div>
      ${publico()}
      <div class="estrella">${PERSONAJES.luna.dibujar()}</div>
    </div>
    <div class="menu">
      <button data-ir="jugar"><b>▶ JUGAR</b>${Progreso.siguiente()?.niveles ? `<small>NIVEL ${nivel}</small>` : ''}</button>
      <button data-ir="galeria"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="3" y="3" width="42" height="42" rx="8" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="22" cy="21" r="8" fill="currentColor"/><path d="M10 43c0-16 24-16 24 0zM26 14c5-7 13-3 11 5-1 5 0 8 2 10-6 0-9-4-8-10 .5-3-1-4-4-3z" fill="currentColor"/></svg>GALERÍA</button>
      <button data-ir="niveles"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M24 4l6 13 14 2-10 10 3 15-13-7-13 7 3-15L4 19l14-2z" fill="none" stroke="currentColor" stroke-width="4" stroke-linejoin="round"/></svg>NIVELES</button>
    </div>`;
  const destinos = { jugar: () => partida(), galeria, niveles: verNiveles };
  app.querySelectorAll('[data-ir]').forEach(b => b.onclick = () => destinos[b.dataset.ir]());
}

// Chispa and Kiwi have no prizes yet, so the same six parts are shown as shadows.
function galeria() {
  const premios = PREMIOS.filter(p => p.personaje === 'luna');
  const fila = conseguidos => `<div class="mini">${premios.map(p => {
    const tiene = conseguidos && Progreso.tiene(p.id);
    return `<span class="${tiene ? '' : 'falta'}">${icono(p.parte, tiene ? Progreso.color(p.id) : '#fff')}</span>`;
  }).join('')}</div>`;
  app.innerHTML = `${CASA}<h1 class="neon">GALERÍA</h1>
    <div class="galeria">
      <button class="ficha" data-ficha="luna">${PERSONAJES.luna.dibujar()}<b>${nombreLuna()}</b>${fila(true)}</button>
      ${Object.entries(SILUETAS).map(([id, svg]) =>
        `<button class="ficha oculta" data-ficha="${id}" aria-label="Por conseguir"><div class="sombra">${svg}<i>?</i></div><b>???</b>${fila(false)}</button>`).join('')}
    </div>
    <p class="aviso"></p>`;
  alInicio();
  app.querySelector('[data-ficha="luna"]').onclick = () => camerino();
  app.querySelectorAll('.oculta').forEach(b => b.onclick = () =>
    app.querySelector('.aviso').textContent = `PRIMERO COMPLETA A ${nombreLuna().toUpperCase()}`);
}

// Passed levels can be replayed without changing progress.
function verNiveles() {
  const actual = Progreso.siguiente();
  app.innerHTML = `${CASA}<h1 class="neon">NIVELES</h1>
    ${PREMIOS.map(p => `<div class="camino ${p.niveles ? '' : 'cerrado'}">
      ${icono(p.parte, Progreso.color(p.id))}
      ${p.niveles ? p.niveles.map((prueba, i) => {
        const hecho = i < Progreso.hechas(p.id);
        const toca = p === actual && i === Progreso.hechas(p.id);
        return `<button class="paso ${hecho ? 'hecho' : toca ? 'toca' : ''}" data-prueba="${prueba}" ${hecho || toca ? '' : 'disabled'}
          aria-label="Nivel ${i + 1}">${hecho ? '★' : toca ? i + 1 : '🔒'}</button>`;
      }).join('') : '<span>🔒 PRONTO</span>'}
    </div>`).join('')}`;
  alInicio();
  app.querySelectorAll('.paso.hecho').forEach(b => b.onclick = () => partida(b.dataset.prueba, true));
  app.querySelectorAll('.paso.toca').forEach(b => b.onclick = () => partida());
}

function camerino(elegido) {
  const meta = Progreso.siguiente();
  app.innerHTML = `${CASA}<button class="volver atras" aria-label="Volver a la galería">←</button><button class="nombre" aria-label="Cambiar el nombre"><h1>${nombreLuna()}</h1> ✏️</button>${PERSONAJES.luna.dibujar()}
    <div class="lado"><div class="huecos">${PREMIOS.map(p => `<button class="hueco ${Progreso.tiene(p.id) ? '' : 'cerrado'} ${p.id === elegido ? 'activo' : ''}"
      data-id="${p.id}" aria-label="${p.nombre}">${icono(p.parte, Progreso.color(p.id))}</button>`).join('')}</div>
    ${elegido === 'luna-chaqueta' ? `<div class="disenos">${Object.entries(DISENOS).map(([id, d]) =>
      `<button class="diseno ${id === disenoChaqueta() ? 'activo' : ''}" data-diseno="${id}" aria-label="${d.nombre}">
      <svg viewBox="0 0 100 100" fill="#fff">${d.icono}</svg></button>`).join('')}</div>` : ''}
    <div class="colores">${elegido ? COLORES.map(c => `<button class="color" style="background:${c}" data-color="${c}" aria-label="Color"></button>`).join('') + Object.keys(ESTAMPADOS).map(e => `<button class="color" data-color="url(#${e})" aria-label="${e}">
      <svg viewBox="0 0 40 40"><rect width="40" height="40" fill="url(#${e})"/></svg></button>`).join('') : ''}</div>
    ${meta?.niveles ? `<div class="puntos">${icono(meta.parte).replace('<svg', '<svg width="34" height="34"')} ${puntos(meta)}</div>`
      : '<p>¡Pronto habrá más premios!</p>'}
    <button class="grande" id="jugar">▶ Jugar</button></div>`;
  app.querySelectorAll('.hueco:not(.cerrado)').forEach(b => b.onclick = () => camerino(b.dataset.id));
  app.querySelectorAll('.color').forEach(b => b.onclick = () => { Progreso.pintar(elegido, b.dataset.color); camerino(elegido); });
  app.querySelectorAll('.diseno').forEach(b => b.onclick = () => { Progreso.pintar('luna-chaqueta-diseno', b.dataset.diseno); camerino(elegido); });
  app.querySelector('.nombre').onclick = () => escribirNombre();
  app.querySelector('#jugar').onclick = () => partida();
  app.querySelector('.atras').onclick = () => galeria();
  alInicio();
}

// El nombre solo se guarda en el dispositivo.
const nombreLuna = () => Progreso.color('luna-nombre') || 'Luna';

function escribirNombre() {
  let texto = '';
  app.innerHTML = `<div class="barra"><button class="volver" aria-label="Volver">←</button>
    <p class="consigna">ESCRIBE SU NOMBRE</p><span style="width:52px"></span></div>
    <p class="escrito"></p>
    <div class="letras">${[...'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ'].map(l => `<button>${l}</button>`).join('')}
      <button class="caja"></button><button class="borrar" aria-label="Borrar">⌫</button></div>
    <button class="grande">✔ LISTO</button>`;
  const pintar = () => app.querySelector('.escrito').textContent = texto || '_';
  app.querySelectorAll('.letras button:not(.borrar, .caja)').forEach(b => b.onclick = () => {
    if (texto.length < 10) texto += b.textContent;
    pintar();
  });
  const letras = app.querySelectorAll('.letras button:not(.borrar, .caja)');
  const caja = app.querySelector('.caja');
  let minusculas = false;
  // El botón enseña a qué tipo de letra se cambia.
  const cambiarCaja = () => {
    letras.forEach(b => b.textContent = b.textContent[minusculas ? 'toLowerCase' : 'toUpperCase']());
    caja.textContent = minusculas ? 'ABC' : 'abc';
  };
  caja.onclick = () => { minusculas = !minusculas; cambiarCaja(); };
  cambiarCaja();
  app.querySelector('.borrar').onclick = () => { texto = texto.slice(0, -1); pintar(); };
  app.querySelector('.volver').onclick = () => camerino();
  // Sin letras se queda el nombre que tenía.
  app.querySelector('.grande').onclick = () => {
    if (texto) Progreso.pintar('luna-nombre', texto);
    camerino();
  };
  pintar();
}

// Sin "elegida" toca la prueba que corresponde; al perder se repite la misma.
// "repaso" replays a passed level and adds no progress.
function partida(elegida, repaso) {
  const meta = Progreso.siguiente();
  const premio = meta?.niveles ? meta : null;
  const nombres = Object.keys(PRUEBAS);
  // Sin premio preparado salen pruebas al azar.
  const nombre = elegida || (premio ? premio.niveles[Progreso.hechas(premio.id)] : nombres[Math.floor(Math.random() * nombres.length)]);
  const prueba = PRUEBAS[nombre];
  app.innerHTML = `<div class="barra">${CASA}
    <p class="consigna">${prueba.consigna}</p><span style="width:52px"></span></div>
    <div class="batalla"></div><div id="zona"></div>`;
  alInicio();
  const zona = app.querySelector('#zona');
  const p = partidaConBatalla(app.querySelector('.batalla'), zona, prueba.demonio, prueba.limite, {
    alPerder: () => ({ seguir: () => partida(nombre, repaso) }),
    alGanar() {
      if (repaso) return { boton: 'Ver niveles', seguir: verNiveles };
      const conseguido = premio && Progreso.superarEtapa(premio);
      if (conseguido) return { titulo: `¡${premio.nombre}!`, boton: `Ver a ${nombreLuna()}`, seguir: () => camerino(premio.id),
        extra: icono(premio.parte, Progreso.color(premio.id)).replace('<svg', '<svg width="120" height="120"') };
      return { boton: 'Seguir ▶', seguir: () => partida(), extra: premio ? `<div class="puntos">${puntos(premio)}</div>` : '' };
    },
  });
  prueba.jugar(zona, p);
}

inicio();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
