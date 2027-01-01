// Prueba de sumas con dibujos. "maximo" es el mayor resultado posible.
function jugarSumas(zona, alAvanzar, alGanar, rondas = 5, maximo = 10, alFallar = () => {}) {
  const azar = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  let n = 0, anterior = 0;
  const mostrar = () => {
    let total;
    // Past 10 there are no drawings to count, and the second number has one digit.
    const grande = maximo > 10;
    do total = azar(grande ? Math.ceil(maximo / 2) : 3, maximo); while (total === anterior);
    anterior = total;
    const b = azar(grande ? 2 : 1, grande ? 9 : total - 1), a = total - b;
    const opciones = new Set([total]);
    while (opciones.size < 5) opciones.add(azar(Math.max(1, total - 4), Math.min(maximo, total + 4)));
    const grupo = (cuantos, dibujo) => `<div class="grupo">${carta(dibujo).repeat(cuantos)}</div>`;
    zona.innerHTML = `${grande ? '' : `<div class="cuenta">${grupo(a, 0)}<span class="operacion">+</span>${grupo(b, 1)}</div>`}
      <p class="operacion ${grande ? 'grande-cuenta' : ''}">${a} + ${b} = <span id="resultado">?</span></p>
      <div class="fila numeros">${[...opciones].sort((x, y) => x - y).map(o => `<button class="silaba">${o}</button>`).join('')}</div>`;
    zona.querySelectorAll('.silaba').forEach(boton => boton.onclick = () => {
      if (Number(boton.textContent) !== total) {
        sonar(220);
        alFallar();
        boton.classList.remove('mal'); void boton.offsetWidth; boton.classList.add('mal');
        return;
      }
      zona.querySelectorAll('.silaba').forEach(x => x.onclick = null);
      zona.querySelector('#resultado').textContent = total;
      boton.classList.add('pista');
      sonar(660, 880);
      alAvanzar(++n, rondas);
      setTimeout(() => n < rondas ? mostrar() : alGanar(), 1400);
    });
  };
  alAvanzar(0, rondas);
  mostrar();
}
