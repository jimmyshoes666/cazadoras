// Prueba "lee y toca": leer una palabra o frase y tocar su dibujo.
const ROJO = '#e8353f', AZUL = '#3d8bff', VERDE = '#5ccf4a';

const gato = c => `<path fill="${c}" d="M18 34L12 6 36 20Q50 14 64 20L88 6 82 34Q98 92 50 92T18 34Z"/><circle cx="36" cy="48" r="5" fill="#2b1b3d"/><circle cx="64" cy="48" r="5" fill="#2b1b3d"/><path fill="#fff" d="M44 62H56L50 70Z"/><path fill="none" d="M10 60L30 64M10 74L30 70M90 60L70 64M90 74L70 70"/>`;
const pez = c => `<path fill="${c}" d="M8 50Q36 12 72 50 36 88 8 50ZM72 50L94 28V72Z"/><circle cx="28" cy="44" r="5" fill="#2b1b3d"/>`;
const casa = c => `<path fill="#8a5a3b" d="M4 48L50 8 96 48Z"/><path fill="${c}" d="M16 48H84V92H16Z"/><path fill="#fff4d6" d="M40 62H60V92H40ZM22 58H34V70H22ZM66 58H78V70H66Z"/>`;
const coche = c => `<path fill="${c}" d="M6 66V50L22 46 34 26H68L82 46 94 52V66Z"/><path fill="#cfeaff" d="M37 32H50V46H27ZM55 32H65L74 46H55Z"/><circle cx="28" cy="68" r="11" fill="#2b1b3d"/><circle cx="74" cy="68" r="11" fill="#2b1b3d"/>`;

const FIGURAS = {
  sol: '<path fill="none" stroke="#f0a81c" stroke-width="6" d="M50 4V20M50 80V96M4 50H20M80 50H96M17 17L29 29M71 71L83 83M17 83L29 71M71 29L83 17"/><circle cx="50" cy="50" r="22" fill="#ffd23f"/>',
  luna: '<path fill="#ffd23f" d="M62 8A44 44 0 1 0 92 66 36 36 0 0 1 62 8Z"/>',
  flor: '<path fill="none" stroke="#3a9d2f" stroke-width="6" d="M50 55V96"/><g fill="#ff5fa2"><circle cx="50" cy="18" r="15"/><circle cx="71" cy="33" r="15"/><circle cx="63" cy="57" r="15"/><circle cx="37" cy="57" r="15"/><circle cx="29" cy="33" r="15"/></g><circle cx="50" cy="39" r="13" fill="#ffd23f"/>',
  pelota: '<circle cx="50" cy="50" r="42" fill="#fff"/><path fill="#e8353f" d="M50 8Q14 30 14 70 2 30 50 8ZM50 8Q86 30 86 70 98 30 50 8Z"/><path fill="#3d8bff" d="M50 8Q28 45 38 91Q50 94 62 91 72 45 50 8Z"/>',
  paloma: '<path fill="#fff" d="M8 40L30 44Q30 20 50 24 62 28 58 44L94 34Q92 78 52 78 26 76 24 52Z"/><path fill="none" d="M44 52Q60 70 76 52M46 78V92M58 78V92"/><circle cx="42" cy="36" r="4" fill="#2b1b3d"/><path fill="#ff8a1f" d="M30 40L14 46 30 48Z"/>',
  pato: '<path fill="#ffd23f" d="M10 56Q20 92 58 88T90 56Q74 64 62 56 84 46 76 24T46 14Q28 26 40 54 22 62 10 56Z"/><path fill="#ff8a1f" d="M76 30L96 36 76 44Z"/><circle cx="62" cy="28" r="4" fill="#2b1b3d"/>',
  mariposa: '<g fill="#8a5cff"><path d="M48 46Q20 4 8 20T48 56ZM52 46Q80 4 92 20T52 56Z"/></g><g fill="#ff5fa2"><path d="M48 56Q14 56 18 78T48 66ZM52 56Q86 56 82 78T52 66Z"/></g><path fill="#2b1b3d" d="M46 34Q50 28 54 34V78Q50 84 46 78Z"/><path fill="none" d="M48 32Q42 16 34 14M52 32Q58 16 66 14"/>',
  manzana: '<path fill="#e8353f" d="M50 30Q78 14 90 40T72 90Q60 96 50 88 40 96 28 90T10 40Q22 14 50 30Z"/><path fill="#5ccf4a" d="M52 20Q62 2 80 8 72 26 52 20Z"/><path fill="none" stroke-width="5" d="M50 30Q50 16 44 8"/>',
  mano: '<path fill="#ffd0a8" d="M30 94V70L10 52Q8 40 20 42L32 52V18Q38 8 44 18V46H46V10Q52 0 58 10V46H60V16Q66 6 72 16V50H74V30Q80 22 86 30V66Q84 82 72 94Z"/>',
  gatoAzul: gato(AZUL), gatoRojo: gato(ROJO), pezAzul: pez(AZUL),
  casaRoja: casa(ROJO), casaVerde: casa(VERDE), cocheRojo: coche(ROJO),
};

// De fácil a difícil. La primera opción es la correcta; los colores de las otras obligan a leer entero.
const LECTURAS = [
  { texto: 'SOL', opciones: ['sol', 'luna', 'flor'] },
  { texto: 'PELOTA', opciones: ['pelota', 'paloma', 'pato'] },
  { texto: 'MARIPOSA', opciones: ['mariposa', 'manzana', 'mano'] },
  { texto: 'EL GATO AZUL', opciones: ['gatoAzul', 'gatoRojo', 'pezAzul'] },
  { texto: 'LA CASA ROJA', opciones: ['casaRoja', 'casaVerde', 'cocheRojo'] },
];

// Figures that only differ in colour or shape: the closest distractors.
const FAMILIAS = [['gatoAzul', 'gatoRojo', 'gatoVerde'], ['pezAzul', 'pezRojo'], ['casaRoja', 'casaVerde', 'casaAzul'], ['cocheRojo', 'cocheAzul', 'cocheVerde']];
const parecidas = nombre => FAMILIAS.find(f => f.includes(nombre)) || [nombre];

// Completes the hand written options up to "total" without repeating the right answer.
// Scene names are "a+b" (side by side) or "a/b" (a on top of b).
function completar(opciones, total = 9) {
  const [buena] = opciones;
  const signo = buena.match(/[+/]/)?.[0];
  const simples = Object.keys(FIGURAS).filter(n => !/[+/]/.test(n));
  const salida = [...opciones];
  const meter = nombre => { if (salida.length < total && !salida.includes(nombre)) salida.push(nombre); };
  if (!signo) {
    mezclar([...parecidas(buena)]).forEach(meter);
    mezclar(simples).forEach(meter);
    return salida;
  }
  const [a, b] = buena.split(signo);
  const montar = signo === '+' ? juntos : encima;
  // Side by side the order does not matter, so only on top scenes can be flipped.
  const cambios = [...parecidas(a).map(x => [x, b]), ...parecidas(b).map(x => [a, x])];
  if (signo === '/') cambios.push([b, a]);
  mezclar(cambios).forEach(([x, y]) => meter(montar(x, y)));
  mezclar(simples).filter(n => n !== a && n !== b).forEach((n, i) => meter(i % 2 ? montar(a, n) : montar(n, b)));
  return salida;
}

function jugarLeer(zona, alAvanzar, alGanar, alFallar = () => {}, lecturas = LECTURAS) {
  let n = 0;
  const mostrar = () => {
    const { texto, opciones } = lecturas[n];
    let resuelta = false;
    zona.innerHTML = `<p class="lectura">${texto}</p><div class="elegir">${mezclar(completar(opciones)).map(o =>
      `<button class="figura" data-figura="${o}" aria-label="Dibujo"><svg viewBox="0 0 100 100" stroke="#2b1b3d" stroke-width="2">${FIGURAS[o]}</svg></button>`).join('')}</div>`;
    zona.querySelectorAll('.figura').forEach(b => b.onclick = () => {
      if (resuelta) return;
      if (b.dataset.figura !== opciones[0]) {
        sonar(220);
        alFallar();
        b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal');
        return;
      }
      resuelta = true;
      b.classList.add('bien');
      sonar(660, 880);
      decir(texto);
      alAvanzar(++n, lecturas.length);
      setTimeout(() => n < lecturas.length ? mostrar() : alGanar(), 1400);
    });
  };
  mostrar();
}
