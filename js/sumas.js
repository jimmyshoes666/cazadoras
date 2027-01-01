// Prueba de sumas con dibujos. "maximo" es el mayor resultado posible.
function jugarSumas(zona, alAvanzar, alGanar, rondas = 5, maximo = 10, alFallar = () => {}) {
  const azar = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  let n = 0, anterior = 0;
  const mostrar = () => {
    let total;
    do total = azar(3, maximo); while (total === anterior);
    anterior = total;
    const a = azar(1, total - 1), b = total - a;
    const opciones = new Set([total]);
    while (opciones.size < 3) opciones.add(azar(Math.max(2, total - 3), Math.min(maximo, total + 3)));
    const grupo = (cuantos, dibujo) => `<div class="grupo">${carta(dibujo).repeat(cuantos)}</div>`;
    zona.innerHTML = `<div class="cuenta">${grupo(a, 0)}<span class="operacion">+</span>${grupo(b, 1)}</div>
      <p class="operacion">${a} + ${b} = <span id="resultado">?</span></p>
      <div class="fila">${[...opciones].sort((x, y) => x - y).map(o => `<button class="silaba">${o}</button>`).join('')}</div>`;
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
