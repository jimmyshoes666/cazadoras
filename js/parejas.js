const DIBUJOS = [
  '<path fill="#f0a81c" d="M50 6L62 36 95 38 69 59 78 92 50 73 22 92 31 59 5 38 38 36Z"/>',
  '<path fill="#e8356d" d="M50 90C-20 45 20-5 50 28 80-5 120 45 50 90Z"/>',
  '<g fill="#6a3fd0"><ellipse cx="30" cy="76" rx="18" ry="13"/><ellipse cx="72" cy="66" rx="18" ry="13"/><path d="M42 76V18L90 8V66H80V24L52 30V76Z"/></g>',
  '<path fill="#8a5cff" d="M18 34L12 6 36 20Q50 14 64 20L88 6 82 34Q98 92 50 92T18 34Z"/><g fill="#fff"><circle cx="36" cy="48" r="11"/><circle cx="66" cy="50" r="8"/></g><circle cx="38" cy="50" r="5"/><circle cx="65" cy="51" r="4"/><path d="M32 68Q50 86 70 68Z" fill="#fff"/>',
  '<path fill="#17a89a" d="M58 4L20 56H46L36 96 82 40H54Z"/>',
  '<path fill="#3d8bff" d="M62 8A44 44 0 1 0 92 66 36 36 0 0 1 62 8Z"/>',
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
  tablero.style.gridTemplateColumns = `repeat(${parejas <= 2 ? 2 : parejas <= 4 ? (parejas === 3 ? 3 : 4) : 4}, minmax(0, 1fr))`;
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
