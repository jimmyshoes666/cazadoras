const DIBUJOS = [
  '<path fill="#f0a81c" d="M50 6L62 36 95 38 69 59 78 92 50 73 22 92 31 59 5 38 38 36Z"/>',
  '<path fill="#e8356d" d="M50 90C-20 45 20-5 50 28 80-5 120 45 50 90Z"/>',
  '<g fill="#6a3fd0"><ellipse cx="30" cy="76" rx="18" ry="13"/><ellipse cx="72" cy="66" rx="18" ry="13"/><path d="M42 76V18L90 8V66H80V24L52 30V76Z"/></g>',
  '<path fill="#8a5cff" d="M18 34L12 6 36 20Q50 14 64 20L88 6 82 34Q98 92 50 92T18 34Z"/><g fill="#fff"><circle cx="36" cy="48" r="11"/><circle cx="66" cy="50" r="8"/></g><circle cx="38" cy="50" r="5"/><circle cx="65" cy="51" r="4"/><path d="M32 68Q50 86 70 68Z" fill="#fff"/>',
  '<path fill="#17a89a" d="M58 4L20 56H46L36 96 82 40H54Z"/>',
  '<path fill="#3d8bff" d="M62 8A44 44 0 1 0 92 66 36 36 0 0 1 62 8Z"/>',
  '<g fill="#ff7a2c"><circle cx="50" cy="22" r="18"/><circle cx="78" cy="42" r="18"/><circle cx="67" cy="75" r="18"/><circle cx="33" cy="75" r="18"/><circle cx="22" cy="42" r="18"/></g><circle cx="50" cy="50" r="17" fill="#ffd23f"/>',
  '<circle cx="50" cy="50" r="24" fill="#f5c518"/><path stroke="#f5c518" stroke-width="9" stroke-linecap="round" d="M50 6V16M50 84V94M6 50H16M84 50H94M19 19L26 26M74 74L81 81M81 19L74 26M26 74L19 81"/>',
  '<path fill="#e8404c" d="M8 30L30 50 50 16 70 50 92 30 82 82H18Z"/><g fill="#ffd23f"><circle cx="35" cy="68" r="6"/><circle cx="50" cy="66" r="6"/><circle cx="65" cy="68" r="6"/></g>',
  '<path fill="#3fa34d" d="M50 6Q92 34 78 66Q68 88 50 86Q32 88 22 66Q8 34 50 6Z"/><path stroke="#1f6b30" stroke-width="5" fill="none" stroke-linecap="round" d="M50 30V96M50 56L34 44M50 68L68 54"/>',
];
const carta = i => `<svg viewBox="0 0 100 100">${DIBUJOS[i]}</svg>`;

let audio;
function sonar(...notas) {
  try {
    audio ||= new AudioContext();
    notas.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .1;
      o.frequency.value = f;
      g.gain.setValueAtTime(.15, t);
      g.gain.exponentialRampToValueAtTime(.001, t + .2);
      o.connect(g).connect(audio.destination);
      o.start(t); o.stop(t + .2);
    });
  } catch {}
}

const mezclar = a => {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function jugarParejas(tablero, parejas, alGanar, alAvanzar = () => {}, alFallar = () => {}) {
  const tipos = mezclar(DIBUJOS.map((_, i) => i)).slice(0, parejas);
  let primera = null, bloqueado = false, quedan = parejas;
  const columnas = parejas <= 2 ? 2 : parejas === 3 ? 3 : parejas >= 10 ? 5 : 4;
  tablero.style.gridTemplateColumns = `repeat(${columnas}, minmax(0, 1fr))`;
  // Width to height ratio of the board, so that it always fits on screen.
  tablero.style.setProperty('--proporcion', (columnas * 3) / (Math.ceil(parejas * 2 / columnas) * 4));
  mezclar([...tipos, ...tipos]).forEach(tipo => {
    const b = document.createElement('button');
    b.className = 'carta';
    b.dataset.tipo = tipo;
    b.innerHTML = carta(tipo);
    b.onclick = () => {
      if (bloqueado || b.classList.contains('abierta')) return;
      b.classList.add('abierta');
      sonar(520);
      if (!primera) { primera = b; return; }
      const otra = primera;
      primera = null;
      if (otra.dataset.tipo === b.dataset.tipo) {
        otra.classList.add('lista'); b.classList.add('lista');
        sonar(660, 880);
        alAvanzar(parejas - quedan + 1, parejas);
        if (--quedan === 0) setTimeout(alGanar, 600);
      } else {
        bloqueado = true;
        alFallar();
        setTimeout(() => {
          otra.classList.remove('abierta'); b.classList.remove('abierta');
          bloqueado = false;
        }, 900);
      }
    };
    tablero.append(b);
  });
}
