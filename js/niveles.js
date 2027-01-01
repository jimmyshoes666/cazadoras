// "niveles": las pruebas (de pruebas.js) que hay que superar, en orden, para conseguir el premio.
// Un premio sin "niveles" se ve cerrado en el camerino: todavía no está preparado.
// No cambiar los "id": son los que se guardan en el progreso.
const PREMIOS = [
  { id: 'luna-chaqueta', personaje: 'luna', parte: 'chaqueta', nombre: 'Chaqueta' },
  { id: 'luna-pelo',     personaje: 'luna', parte: 'pelo',     nombre: 'Pelo' },
  { id: 'luna-falda',    personaje: 'luna', parte: 'falda',    nombre: 'Falda' },
  { id: 'luna-botas',    personaje: 'luna', parte: 'botas',    nombre: 'Botas' },
  { id: 'luna-micro',    personaje: 'luna', parte: 'micro',    nombre: 'Micrófono' },
  { id: 'luna-mascota',  personaje: 'luna', parte: 'mascota',  nombre: 'Mascota' },
];
// Every prize has the same five games; DIFICULTAD sets how hard they are.
// One demon per level, in the same order. The jacket keeps the first five (batalla.js).
const DEMONIOS_DE = {
  'luna-chaqueta': ['sombra', 'ciclope', 'pulpo', 'fuego', 'hielo'],
  'luna-pelo':     ['medusa', 'arana', 'buho', 'fantasma', 'calabaza'],
  'luna-falda':    ['tiburon', 'cangrejo', 'linterna', 'globo', 'caballito'],
  'luna-botas':    ['golem', 'arbol', 'seta', 'jabali', 'cactus'],
  'luna-micro':    ['tormenta', 'altavoz', 'tambor', 'tornado', 'campana'],
  'luna-mascota':  ['dragon', 'lobo', 'cobra', 'toro', 'leon'],
};
PREMIOS.forEach(p => {
  p.niveles = ['palabras', 'sumas', 'parejas', 'leer', 'luces'];
  p.demonios = DEMONIOS_DE[p.id];
});
const COLORES = ['#ff5fa2', '#e8353f', '#ff8a1f', '#ffd23f', '#5ccf4a', '#17c3b2', '#3d8bff', '#8a5cff',
  '#ffb3d9', '#7fd8ff', '#b7f05a', '#c9204f', '#ffffff', '#4a4a5e'];

// Estampados: se eligen y se guardan igual que un color, como 'url(#id)'.
const franjas = (colores, ancho) => colores
  .map((c, i) => `<rect x="${i * ancho}" width="${ancho}" height="60" fill="${c}"/>`).join('');
const motivo = (id, lado, dibujo, giro = 0) =>
  `<pattern id="${id}" patternUnits="userSpaceOnUse" width="${lado}" height="${lado}" patternTransform="rotate(${giro})">${dibujo}</pattern>`;
const ESTAMPADOS = {
  arcoiris: motivo('arcoiris', 48, franjas(['#e8353f', '#ff8a1f', '#ffd23f', '#5ccf4a', '#3d8bff', '#8a5cff'], 8), 45),
  rayas: motivo('rayas', 20, franjas(['#ff5fa2', '#ffffff'], 10), 45),
  lunares: motivo('lunares', 24, '<rect width="24" height="24" fill="#e8353f"/><circle cx="6" cy="6" r="5" fill="#fff"/><circle cx="18" cy="18" r="5" fill="#fff"/>'),
  estrellas: motivo('estrellas', 30, '<rect width="30" height="30" fill="#3d3a9e"/><path fill="#ffd23f" d="M15 4L18 12 27 12 20 17 23 26 15 21 7 26 10 17 3 12 12 12Z"/>'),
  corazones: motivo('corazones', 26, '<rect width="26" height="26" fill="#ffb3d9"/><path fill="#c9204f" d="M13 22C-2 12 7 0 13 8C19 0 28 12 13 22Z"/>'),
  galaxia: motivo('galaxia', 50, '<rect width="50" height="50" fill="#5b2fa8"/><circle cx="14" cy="16" r="15" fill="#c04fd0" opacity=".7"/><circle cx="38" cy="38" r="14" fill="#17c3b2" opacity=".7"/><g fill="#fff"><circle cx="8" cy="38" r="2.5"/><circle cx="30" cy="10" r="1.8"/><circle cx="42" cy="24" r="2.5"/><circle cx="22" cy="30" r="1.5"/></g>'),
  leopardo: motivo('leopardo', 32, '<rect width="32" height="32" fill="#f0b04a"/><g fill="#a9621f"><circle cx="9" cy="9" r="4"/><circle cx="25" cy="24" r="4.5"/></g><g fill="none" stroke="#3a2114" stroke-width="3" stroke-linecap="round"><path d="M4 12Q2 4 10 3M15 7Q16 14 9 15M21 19Q29 17 31 24M28 30Q20 31 19 25M24 5l3 3M6 25l3 2"/></g>'),
};
document.body.insertAdjacentHTML('beforeend',
  `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.values(ESTAMPADOS).join('')}</defs></svg>`);
