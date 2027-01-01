// Escenario de concierto: cada acierto rompe al demonio; cada fallo lo acerca y lo hace crecer.
// Un demonio distinto por prueba. Cada uno tiene 4 piezas que se rompen, en el orden en que se escriben.
const GRIETAS = `<path class="grieta g1" d="M-8-36L-2-26-10-20-4-10"/><path class="grieta g2" d="M30-6L18 2 22 12 10 18"/>
  <path class="grieta g3" d="M-32 16L-20 20-18 30-8 32"/><path class="grieta g4" d="M4 50L6 38-2 30 8 24"/>`;
const espejo = d => `<g transform="scale(-1 1)">${d}</g>`;
const ojos = (color, d) => `<path class="ojo" d="${d}" fill="${color}"/>`;
const boca = (fondo, d, dientes) => `<path d="${d}" fill="${fondo}"/><path d="${dientes}" fill="#fff"/>`;

const DEMONIOS = (() => {
  const ala = '<path class="aleteo" d="M30-8L78-44 70-14 80-8 64 4 72 20 34 22Z" fill="#4a1030" stroke="#ff3b5c" stroke-width="1.5"/>';
  const cuerno = '<path d="M32-34C58-40 62-66 48-78C48-60 34-56 16-48Z" fill="#e8dcc4"/>';
  const brazo = '<path d="M36 6Q66 4 66 30L76 46 66 40 64 52 58 40 50 48 52 32Q50 22 34 26Z" fill="#2f7a3a" stroke="#8dff7a" stroke-width="1.5"/>';
  const pua = '<path d="M18-44L50-74 38-32Z" fill="#c8ff6a"/>';
  const llama = '<path class="aleteo" d="M28 0Q60-6 62-44Q68-18 78-20Q76 20 34 30Z" fill="#ff8a1f" stroke="#ffd21f" stroke-width="2"/>';
  const punta = '<path d="M14-42Q22-66 40-76Q36-58 44-52Q50-58 48-68Q66-46 36-26Z" fill="#ff5a1f"/>';
  const alto = '<path class="aleteo" d="M30 4Q70 6 62-26Q58-40 70-48Q52-52 50-32Q54-12 30-14Z" fill="#5b2bb0" stroke="#c58bff" stroke-width="2"/>';
  const bajo = '<path class="aleteo" d="M24 24Q54 30 50 52Q48 68 70 66Q54 82 40 66Q34 44 14 38Z" fill="#5b2bb0" stroke="#c58bff" stroke-width="2"/>';
  const hombro = '<path d="M30-14L78-38 66-6 76 8 36 18Z" fill="#9fe8ff" stroke="#fff" stroke-width="1.5"/>';
  const cresta = '<path d="M10-46L28-78 32-54 52-66 36-28Z" fill="#d6f6ff"/>';

  return {
    // Murciélago oscuro
    sombra: {
      aura: '#ff3b5c',
      piezas: [espejo(ala), cuerno, ala, espejo(cuerno)],
      cuerpo: `<path d="M0-52C30-52 44-30 40-6L50 26 36 22 40 60 22 46 14 70 0 52-14 70-22 46-40 60-36 22-50 26-40-6C-44-30-30-52 0-52Z" fill="#2a0e3d" stroke="#ff3b5c" stroke-width="2"/>
        ${ojos('#ffd21f', 'M-31-27L-5-13Q-18-2-28-11Z M31-27L5-13Q18-2 28-11Z')}
        <path d="M-18-18V-9M18-18V-9" stroke="#240018" stroke-width="3.5"/><path d="M-36-33L-5-16M36-33L5-16" stroke="#0d0414" stroke-width="6" stroke-linecap="round"/>
        ${boca('#b3123c', 'M-30 6Q-14 14 0 8Q14 14 30 6Q24 40 0 40T-30 6Z', 'M-27 8L-22 24-16 11-10 19-4 11 0 18 4 11 10 19 16 11 22 24 27 8M-19 34L-14 24-8 38 0 30 8 38 14 24 19 34')}`,
    },
    // Cíclope del pantano
    ciclope: {
      aura: '#8dff7a',
      piezas: [espejo(brazo), pua, brazo, espejo(pua)],
      cuerpo: `<path d="M0-54C34-54 48-24 46 8S48 66 28 64Q20 52 12 66Q0 54-12 66Q-20 52-28 64C-48 66-44 40-46 8S-34-54 0-54Z" fill="#16442a" stroke="#8dff7a" stroke-width="2"/>
        <circle cx="0" cy="-16" r="21" fill="#f4ffd6"/><circle class="ojo" cx="0" cy="-14" r="11" fill="#ff3d2e"/><path d="M0-23V-5" stroke="#200" stroke-width="5" stroke-linecap="round"/>
        <path d="M-28-42L0-30 28-42" stroke="#04140a" stroke-width="8" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
        ${boca('#08140c', 'M-32 18Q0 10 32 18Q24 46 0 46T-32 18Z', 'M-26 17L-21 30-15 15ZM26 17L21 30 15 15ZM-18 40L-13 26-7 44ZM18 40L13 26 7 44Z')}`,
    },
    // Demonio de fuego
    fuego: {
      aura: '#ff8a1f',
      piezas: [espejo(llama), punta, llama, espejo(punta)],
      cuerpo: `<path d="M0-60Q10-40 24-46Q26-30 40-26Q52 0 44 28Q34 64 0 66Q-34 64-44 28Q-52 0-40-26Q-26-30-24-46Q-10-40 0-60Z" fill="#8c1206" stroke="#ffb01f" stroke-width="2.5"/>
        ${ojos('#fff35c', 'M-32-20L-6-8-24 2Z M32-20L6-8 24 2Z')}
        <path d="M-36-26L-5-10M36-26L5-10" stroke="#2a0400" stroke-width="6" stroke-linecap="round"/>
        ${boca('#ffd21f', 'M-30 14L-18 20-8 12 0 20 8 12 18 20 30 14Q22 46 0 46T-30 14Z', 'M-22 19L-17 30-12 17ZM22 19L17 30 12 17ZM-9 16L0 28 9 16Z')}`,
    },
    // Pulpo de tres ojos
    pulpo: {
      aura: '#c58bff',
      piezas: [espejo(alto), bajo, alto, espejo(bajo)],
      cuerpo: `<path d="M0-62C36-62 46-32 42-6Q40 18 30 30Q36 44 24 48Q16 38 10 50Q0 40-10 50Q-16 38-24 48Q-36 44-30 30Q-40 18-42-6C-46-32-36-62 0-62Z" fill="#33156b" stroke="#c58bff" stroke-width="2"/>
        <g class="ojo" fill="#5cffe0"><ellipse cx="-19" cy="-16" rx="10" ry="8"/><ellipse cx="19" cy="-16" rx="10" ry="8"/><ellipse cx="0" cy="-38" rx="8" ry="10"/></g>
        <path d="M-19-22V-10M19-22V-10M0-45V-31" stroke="#06221d" stroke-width="4" stroke-linecap="round"/>
        <path d="M-34-28L-8-22M34-28L8-22" stroke="#12042e" stroke-width="5" stroke-linecap="round"/>
        ${boca('#12042e', 'M-22 8Q0-2 22 8Q18 32 0 32T-22 8Z', 'M-18 7L-13 18-8 4ZM18 7L13 18 8 4ZM-10 29L-5 18 0 31 5 18 10 29Z')}`,
    },
    // Gigante de hielo, para el nivel final
    hielo: {
      aura: '#9fe8ff',
      piezas: [espejo(hombro), cresta, hombro, espejo(cresta)],
      cuerpo: `<path d="M-22-50H22L46-22 38 10 48 40 24 66 8 52 0 70-8 52-24 66-48 40-38 10-46-22Z" fill="#17406b" stroke="#9fe8ff" stroke-width="2.5"/>
        ${ojos('#fff', 'M-32-20H-8L-14-8H-26Z M32-20H8L14-8H26Z')}
        <path d="M-36-30L-6-18M36-30L6-18" stroke="#04182e" stroke-width="7"/>
        ${boca('#04182e', 'M-28 8H28L20 34H-20Z', 'M-24 8L-18 22-12 8-6 18 0 8 6 18 12 8 18 22 24 8ZM-18 34L-12 22-6 34ZM6 34L12 22 18 34Z')}`,
    },
  };
})();

function demonio(tipo) {
  const d = DEMONIOS[tipo];
  return `<svg viewBox="-80 -80 160 160" style="--aura:${d.aura}">
    ${d.piezas.map((pieza, i) => `<g class="pieza p${i + 1}">${pieza}</g>`).join('')}
    <g class="cuerpo">${d.cuerpo}${GRIETAS}</g></svg>`;
}

// Siluetas del público: dos filas de cabezas, algunas con el brazo en alto y una barra de luz.
function publico() {
  const persona = (x, y, r, tono, k) => {
    const brazo = k % 3 ? '' : `<g class="brazo-publico" style="animation-delay:-${(k % 7) / 5}s;transform-origin:${x + r}px ${y + r * 2}px">
      <path d="M${x + r} ${y + r * 2}L${x + r * 1.9} ${y - r * .6}" stroke="${tono}" stroke-width="${r * .55}" stroke-linecap="round"/>
      <path d="M${x + r * 1.9} ${y - r * .8}l${r * .25} -${r * 1.2}" stroke="${COLORES[k % COLORES.length]}" stroke-width="${r * .4}" stroke-linecap="round"/></g>`;
    return `${brazo}<circle cx="${x}" cy="${y}" r="${r}" fill="${tono}"/><path fill="${tono}" d="M${x - r * 1.7} 90Q${x - r * 1.7} ${y + r} ${x} ${y + r}T${x + r * 1.7} 90Z"/>`;
  };
  const fila = (n, y, r, tono, desfase) => Array.from({ length: n }, (_, i) =>
    persona(i * 360 / (n - 1), y + (i * 7 % 5) * 2, r + (i % 3), tono, i + desfase)).join('');
  return `<svg class="publico" viewBox="0 0 360 80" preserveAspectRatio="xMidYMax slice">${fila(17, 40, 7, '#4a3282', 1)}${fila(12, 56, 10, '#1b1040', 0)}</svg>`;
}

function crearBatalla(escena, tipo = 'sombra', LIMITE = 4) {
  escena.innerHTML = `<div class="foco"></div><div class="foco"></div>${publico()}
    <div class="luna">${PERSONAJES.luna.dibujar()}<div class="escudo"></div></div>
    <div class="onda"></div>
    <div class="demonio">${demonio(tipo)}</div>`;
  const $ = s => escena.querySelector(s);
  const monstruo = $('.demonio'), svg = monstruo.firstElementChild, luna = $('.luna');
  const PIEZAS = 4;
  // LIMITE: fallos netos para perder (cada acierto resta uno)
  let paso = 0; // cuánto se ha acercado: de 0 a LIMITE
  const animar = (el, clase) => { el.classList.remove(clase); void el.offsetWidth; el.classList.add(clase); };
  // Con más margen los pasos son más cortos: el demonio recorre siempre la misma distancia.
  const colocar = () => {
    const cerca = paso * 4 / LIMITE;
    monstruo.style.transform = `translateX(${-14 * cerca}px) scale(${1 + .1 * cerca})`;
  };

  function estallar() {
    monstruo.classList.add('estalla');
    for (let i = 0; i < 16; i++) {
      const e = document.createElement('b'), a = i / 16 * Math.PI * 2;
      e.className = 'chispa';
      e.textContent = '★';
      e.style.cssText = `--x:${Math.cos(a) * 110}px;--y:${Math.sin(a) * 90}px;color:${COLORES[i % COLORES.length]}`;
      monstruo.append(e);
    }
    luna.classList.add('fiesta');
  }

  return {
    acierto(hechas, total) {
      animar($('.onda'), 'lanzar');
      animar(luna, 'atacar');
      setTimeout(() => {
        if (hechas >= total) return estallar();
        paso = Math.max(0, paso - 1);
        colocar();
        animar(svg, 'dolor');
        // Con menos rondas que piezas se rompen varias a la vez.
        const rotas = Math.round(hechas / total * (PIEZAS + 1));
        for (let i = 0; i < Math.min(rotas, PIEZAS); i++) {
          $('.p' + (i + 1)).classList.add('rota');
          $('.g' + (i + 1)).classList.add('visible');
        }
      }, 450);
    },
    // Devuelve true si el demonio ha alcanzado a Luna.
    fallo() {
      paso = Math.min(LIMITE, paso + 1);
      animar(svg, 'rugir');
      if (paso < LIMITE) {
        colocar();
        animar(luna, 'defender');
        return false;
      }
      monstruo.style.transform = 'translateX(-130px) scale(1.5)';
      luna.classList.add('caida');
      return true;
    },
  };
}

// Monta la batalla y devuelve lo que cada prueba avisa: avanzar, ganar y fallar.
// alGanar y alPerder permiten al juego cambiar el mensaje y el botón del final.
function partidaConBatalla(escena, zona, tipo, limite, { alGanar, alPerder } = {}) {
  const batalla = crearBatalla(escena, tipo, limite);
  const final = ({ titulo, boton = 'Otra vez', seguir = () => location.reload(), extra = '' }) => {
    zona.innerHTML = `${extra}<h1>${titulo}</h1><button class="grande">${boton}</button>`;
    zona.querySelector('button').onclick = seguir;
  };
  return {
    avanzar: (hechas, total) => hechas && batalla.acierto(hechas, total),
    ganar() {
      if (!zona.isConnected) return; // se ha salido de la partida
      confeti();
      sonar(523, 659, 784, 1046);
      final({ titulo: '¡DEMONIO CAZADO!', ...alGanar?.() });
    },
    fallar() {
      if (!zona.isConnected || !batalla.fallo()) return;
      sonar(196, 147, 98);
      final({ titulo: '¡EL DEMONIO TE HA PILLADO!', ...alPerder?.() });
    },
  };
}

function confeti() {
  for (let i = 0; i < 70; i++) {
    const c = document.createElement('i');
    c.className = 'confeti';
    c.style.cssText = `left:${Math.random() * 100}%;background:${COLORES[i % COLORES.length]};animation-delay:${Math.random()}s`;
    document.body.append(c);
    setTimeout(() => c.remove(), 3500);
  }
}
