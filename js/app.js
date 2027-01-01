const app = document.getElementById('app');
const puntos = premio => premio.niveles
  .map((_, i) => `<span class="${i < Progreso.hechas(premio.id) ? 'hecho' : ''}">★</span>`).join('');

const CASA = '<button class="volver casa" aria-label="Inicio">🏠</button>';
const FLECHA = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M19 12H5M11 5L4 12L11 19"/></svg>';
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
  clavesOcultas(app.querySelector('.rotulo'));
}

// Hidden keys for the grown-up: hold the title for 3 seconds and type one.
// They only keep the child out: anyone reading the code can see them.
const CLAVES = {
  CAZADORAS: { pregunta: '¿Borrar todo el avance y los premios?', hacer: () => Progreso.reiniciar() },
  CONCIERTO: { pregunta: '¿Desbloquear todos los niveles y premios?', hacer: () => Progreso.desbloquear() },
};
function clavesOcultas(titulo) {
  let espera;
  const soltar = () => clearTimeout(espera);
  titulo.onpointerdown = () => {
    soltar();
    espera = setTimeout(() => {
      const orden = CLAVES[prompt('Clave')?.trim().toUpperCase()];
      if (!orden || !confirm(orden.pregunta)) return;
      orden.hacer();
      inicio();
    }, 3000);
  };
  titulo.onpointerup = titulo.onpointerleave = titulo.onpointercancel = soltar;
  titulo.oncontextmenu = e => e.preventDefault();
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
// One icon per kind of test, drawn with the button's text colour.
const ICONOS_PRUEBA = {
  palabras: '<text x="20" y="28" text-anchor="middle" font-family="Verdana, sans-serif" font-size="22" font-weight="bold" fill="currentColor" stroke="none">AB</text>',
  sumas: '<path d="M20 7V33M7 20H33" stroke-width="6"/>',
  parejas: '<rect x="5" y="11" width="18" height="24" rx="3"/><rect x="17" y="5" width="18" height="24" rx="3" fill="currentColor" fill-opacity=".45"/>',
  leer: '<path d="M20 11Q13 6 4 9V32Q13 29 20 34Q27 29 36 32V9Q27 6 20 11V34"/>',
  luces: '<path d="M15 27Q8 22 8 15A12 12 0 0 1 32 15Q32 22 25 27V30H15ZM16 36H24"/>',
};
const iconoPrueba = tipo => `<svg viewBox="0 0 40 40" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONOS_PRUEBA[tipo]}</svg>`;

function verNiveles() {
  const actual = Progreso.siguiente();
  app.innerHTML = `${CASA}<h1 class="neon">NIVELES</h1>
    ${PREMIOS.map(p => `<div class="camino ${p.niveles ? '' : 'cerrado'}">
      ${icono(p.parte, Progreso.color(p.id))}
      ${p.niveles ? p.niveles.map((prueba, i) => {
        const hecho = i < Progreso.hechas(p.id);
        const toca = p === actual && i === Progreso.hechas(p.id);
        return `<button class="paso ${hecho ? 'hecho' : toca ? 'toca' : ''}" data-prueba="${prueba}" data-premio="${p.id}" ${hecho || toca ? '' : 'disabled'}
          aria-label="Nivel ${i + 1}: ${PRUEBAS[prueba].consigna.toLowerCase()}">${iconoPrueba(prueba)}</button>`;
      }).join('') : '<span>🔒 PRONTO</span>'}
    </div>`).join('')}`;
  alInicio();
  app.querySelectorAll('.paso.hecho').forEach(b => b.onclick = () => partida(b.dataset.prueba, b.dataset.premio));
  app.querySelectorAll('.paso.toca').forEach(b => b.onclick = () => partida());
}

function muestrasDe(elegido) {
  const boton = (atributo, nombre, dentro, activo) =>
    `<button class="color ${activo ? 'activo' : ''}" ${atributo} aria-label="${nombre}">${dentro}</button>`;
  const lisos = COLORES.map(c => boton(`style="background:${c}" data-color="${c}"`, 'Color', ''));
  // Only jacket and skirt take prints; the rest have their own finishes.
  const estampados = ['luna-chaqueta', 'luna-falda'].includes(elegido) ? Object.keys(ESTAMPADOS).map(e =>
    boton(`data-color="url(#${e})"`, e, `<svg viewBox="0 0 40 40"><rect width="40" height="40" fill="url(#${e})"/></svg>`)) : [];
  const propias = VESTUARIO.muestras(elegido, Progreso.color(elegido)).map(m =>
    boton(m.color ? `data-color="${m.color}"` : `data-acabado="${m.acabado}"`, m.nombre, m.svg, m.activo));
  return [...lisos, ...estampados, ...propias].join('');
}

function camerino(elegido) {
  const meta = Progreso.siguiente();
  const opciones = VESTUARIO.disenos(elegido);
  app.innerHTML = `${CASA}<button class="volver atras" aria-label="Volver a la galería">${FLECHA}</button><button class="nombre" aria-label="Cambiar el nombre"><h1>${nombreLuna()}</h1> ✏️</button>${PERSONAJES.luna.dibujar()}
    <div class="lado"><div class="huecos">${PREMIOS.map(p => `<button class="hueco ${Progreso.tiene(p.id) ? '' : 'cerrado'} ${p.id === elegido ? 'activo' : ''}"
      data-id="${p.id}" aria-label="${p.nombre}">${icono(p.parte, Progreso.color(p.id))}</button>`).join('')}</div>
    ${opciones.length ? `<div class="disenos">${opciones.map(o =>
      `<button class="diseno ${o.activo ? 'activo' : ''}" data-diseno="${o.valor}" aria-label="${o.nombre}">
      <svg viewBox="0 0 100 100" fill="#fff">${o.icono}</svg></button>`).join('')}</div>` : ''}
    <div class="colores">${elegido ? muestrasDe(elegido) : ''}</div>
    ${meta?.niveles ? `<div class="puntos">${icono(meta.parte).replace('<svg', '<svg width="34" height="34"')} ${puntos(meta)}</div>`
      : '<p>¡Pronto habrá más premios!</p>'}
    <button class="grande" id="jugar">▶ Jugar</button></div>`;
  app.querySelectorAll('.hueco:not(.cerrado)').forEach(b => b.onclick = () => camerino(b.dataset.id));
  const guardar = (clave, valor) => { Progreso.pintar(clave, valor); camerino(elegido); };
  app.querySelectorAll('[data-color]').forEach(b => b.onclick = () => guardar(elegido, b.dataset.color));
  app.querySelectorAll('[data-acabado]').forEach(b => b.onclick = () => guardar(elegido + '-acabado', b.dataset.acabado));
  app.querySelectorAll('[data-diseno]').forEach(b => b.onclick = () => guardar(elegido + '-diseno', b.dataset.diseno));
  app.querySelector('.nombre').onclick = () => escribirNombre();
  app.querySelector('#jugar').onclick = () => partida();
  app.querySelector('.atras').onclick = () => galeria();
  alInicio();
}

// El nombre solo se guarda en el dispositivo.
const nombreLuna = () => Progreso.color('luna-nombre') || 'Luna';

function escribirNombre() {
  let texto = '';
  app.innerHTML = `<div class="barra"><button class="volver" aria-label="Volver">${FLECHA}</button>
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
// "repaso" is the prize of a replayed level, which adds no progress.
function partida(elegida, repaso) {
  const meta = Progreso.siguiente();
  const premio = meta?.niveles ? meta : null;
  const nombres = Object.keys(PRUEBAS);
  // Sin premio preparado salen pruebas al azar.
  const nombre = elegida || (premio ? premio.niveles[Progreso.hechas(premio.id)] : nombres[Math.floor(Math.random() * nombres.length)]);
  const prueba = PRUEBAS[nombre];
  const delPremio = PREMIOS.find(x => x.id === repaso) || premio;
  const todos = PREMIOS.flatMap(x => x.demonios);
  const rival = delPremio ? delPremio.demonios[delPremio.niveles.indexOf(nombre)] : todos[Math.floor(Math.random() * todos.length)];
  app.innerHTML = `<div class="barra">${CASA}
    <p class="consigna">${prueba.consigna}</p><button class="volver atras" aria-label="Volver a los niveles">${FLECHA}</button></div>
    <div class="batalla"></div><div id="zona"></div>`;
  alInicio();
  app.querySelector('.atras').onclick = () => verNiveles();
  const zona = app.querySelector('#zona');
  const p = partidaConBatalla(app.querySelector('.batalla'), zona, rival, prueba.limite, {
    alPerder: () => ({ seguir: () => partida(nombre, repaso) }),
    alGanar() {
      if (repaso) return { boton: 'Ver niveles', seguir: verNiveles };
      const conseguido = premio && Progreso.superarEtapa(premio);
      if (conseguido) return { titulo: `¡${premio.nombre}!`, boton: `Ver a ${nombreLuna()}`, seguir: () => camerino(premio.id),
        extra: icono(premio.parte, Progreso.color(premio.id)).replace('<svg', '<svg width="120" height="120"') };
      return { boton: 'Seguir ▶', seguir: () => partida(), extra: premio ? `<div class="puntos">${puntos(premio)}</div>` : '' };
    },
  });
  // A replay keeps the difficulty of its own prize; with everything won, the hardest one.
  const parte = (PREMIOS.find(x => x.id === repaso) || premio)?.parte || 'mascota';
  prueba.jugar(zona, p, DIFICULTAD[parte]);
}

inicio();
if ('serviceWorker' in navigator && location.protocol !== 'file:') navigator.serviceWorker.register('sw.js');
