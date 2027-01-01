// Prueba "luces al ritmo": repetir la secuencia de colores y sonidos.
const LUCES = [
  { color: '#ff5fa2', nota: 523, dibujo: 1 }, // corazón
  { color: '#ffd23f', nota: 659, dibujo: 0 }, // estrella
  { color: '#17c3b2', nota: 784, dibujo: 4 }, // rayo
  { color: '#3d8bff', nota: 988, dibujo: 2 }, // nota
];
const SECUENCIAS = [2, 2, 3, 3, 4]; // luces seguidas en cada ronda

function jugarLuces(zona, alAvanzar, alGanar, alFallar = () => {}, secuencias = SECUENCIAS) {
  zona.innerHTML = `<div class="luces">${LUCES.map((l, i) =>
    `<button class="luz" data-luz="${i}" style="--luz:${l.color}" aria-label="Luz ${i + 1}"><svg viewBox="0 0 100 100">${DIBUJOS[l.dibujo]}</svg></button>`).join('')}</div>
    <button class="grande ya">¡YA!</button>`;
  const botones = [...zona.querySelectorAll('.luz')], ya = zona.querySelector('.ya');
  let n = 0, secuencia = [], puestas = 0, turno = false;

  const encender = i => {
    const b = botones[i];
    b.classList.add('encendida');
    sonar(LUCES[i].nota);
    setTimeout(() => b.classList.remove('encendida'), 400);
  };
  // Si la partida ya ha terminado, los botones no están en la página y no se sigue.
  const ensenar = espera => {
    turno = false;
    puestas = 0;
    zona.classList.add('mirando');
    secuencia.forEach((i, k) => setTimeout(() => botones[0].isConnected && encender(i), espera + k * 700));
    setTimeout(() => { turno = true; zona.classList.remove('mirando'); }, espera + secuencia.length * 700);
  };
  const ronda = espera => {
    // Nunca la misma luz dos veces seguidas: se distingue mejor.
    secuencia = [];
    while (secuencia.length < secuencias[n]) {
      const i = Math.floor(Math.random() * LUCES.length);
      if (i !== secuencia.at(-1)) secuencia.push(i);
    }
    zona.dataset.secuencia = secuencia.join('');
    ensenar(espera);
  };

  botones.forEach((b, i) => b.onclick = () => {
    if (!turno) return;
    encender(i);
    if (i !== secuencia[puestas]) {
      turno = false;
      setTimeout(() => sonar(220), 200);
      alFallar();
      if (b.isConnected) ensenar(1400);
      return;
    }
    if (++puestas < secuencia.length) return;
    turno = false;
    alAvanzar(++n, secuencias.length);
    setTimeout(() => n < secuencias.length ? ronda(300) : alGanar(), 1200);
  });
  ya.onclick = () => { ya.style.visibility = 'hidden'; ronda(300); };
}
