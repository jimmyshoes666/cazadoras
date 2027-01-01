// Prueba "forma la palabra": ordenar sílabas bajo un dibujo.
const PALABRAS = [
  { silabas: ['LU', 'NA'], sobra: 'PA', dibujo: '<path fill="#ffd23f" d="M62 8A44 44 0 1 0 92 66 36 36 0 0 1 62 8Z"/>' },
  { silabas: ['GA', 'TO'], sobra: 'ME', dibujo: '<path fill="#ff8a1f" d="M18 34L12 6 36 20Q50 14 64 20L88 6 82 34Q98 92 50 92T18 34Z"/><g fill="#2b1b3d"><circle cx="36" cy="48" r="6"/><circle cx="64" cy="48" r="6"/><path d="M44 62H56L50 70Z"/></g><path d="M50 70Q44 80 36 74M50 70Q56 80 64 74M8 60L30 64M8 74L30 70M92 60L70 64M92 74L70 70" stroke="#2b1b3d" stroke-width="3" fill="none"/>' },
  { silabas: ['CA', 'SA'], sobra: 'LO', dibujo: '<path fill="#e8353f" d="M4 48L50 8 96 48Z"/><path fill="#ffd9a0" d="M16 48H84V92H16Z"/><path fill="#7b4dff" d="M40 62H60V92H40Z"/><path fill="#3d8bff" d="M22 58H34V70H22ZM66 58H78V70H66Z"/>' },
  { silabas: ['PA', 'TO'], sobra: 'SI', dibujo: '<path fill="#ffd23f" d="M10 56Q20 92 58 88T90 56Q74 64 62 56 84 46 76 24T46 14Q28 26 40 54 22 62 10 56Z"/><path fill="#ff8a1f" d="M76 30L96 36 76 44Z"/><circle cx="62" cy="28" r="4" fill="#2b1b3d"/>' },
  { silabas: ['ME', 'SA'], sobra: 'TU', dibujo: '<path fill="#c98a4b" d="M6 34H94V48H6ZM14 48H26V90H14ZM74 48H86V90H74Z"/>' },
];

function decir(texto) {
  if (!window.speechSynthesis) return;
  speechSynthesis.cancel();
  const voz = new SpeechSynthesisUtterance(texto.toLowerCase());
  voz.lang = 'es-ES';
  voz.rate = .8;
  speechSynthesis.speak(voz);
}

function jugarPalabras(zona, alAvanzar, alGanar, alFallar = () => {}, palabras = PALABRAS) {
  const lista = mezclar([...palabras]);
  let n = 0;
  const mostrar = () => {
    const { silabas, sobra, dibujo } = lista[n];
    let puestas = 0;
    // Longest syllable of the round: CSS shrinks the font so that it fits in its box
    const letras = Math.max(...[...silabas, sobra].map(s => s.length));
    zona.innerHTML = `<div class="tarjeta"><svg class="dibujo" viewBox="0 0 100 100">${dibujo}</svg>
      <button class="volver oir" aria-label="Oír la palabra">🔊</button></div>
      <div class="fila" style="--letras:${letras}">${silabas.map(() => '<span class="casilla"></span>').join('')}</div>
      <div class="fila" style="--letras:${letras}">${mezclar([...silabas, sobra]).map(s => `<button class="silaba">${s}</button>`).join('')}</div>`;
    zona.querySelector('.oir').onclick = () => decir(silabas.join(''));
    zona.querySelectorAll('.silaba').forEach(b => b.onclick = () => {
      if (puestas >= silabas.length) return;
      if (b.textContent !== silabas[puestas]) {
        sonar(220);
        alFallar();
        b.classList.remove('mal'); void b.offsetWidth; b.classList.add('mal');
        return;
      }
      zona.querySelectorAll('.casilla')[puestas++].textContent = b.textContent;
      b.disabled = true;
      sonar(660, 880);
      if (puestas < silabas.length) return;
      decir(silabas.join(''));
      alAvanzar(++n, lista.length);
      setTimeout(() => n < lista.length ? mostrar() : alGanar(), 1400);
    });
  };
  alAvanzar(0, lista.length);
  mostrar();
}
