// Cada parte se dibuja en blanco hasta que se consigue.
const ICONOS = {
  chaqueta: '<path d="M30 18L12 34 18 88H32V46 88H46L44 20ZM70 18L88 34 82 88H68V46 88H54L56 20Z"/>',
  pelo: '<path d="M18 90C8 30 30 8 50 8S92 30 82 90L66 84C76 60 70 40 50 30 30 40 24 60 34 84Z"/>',
  falda: '<path d="M30 20H70L90 80Q50 96 10 80Z"/>',
  botas: '<path d="M22 12H50V62L72 72Q84 80 78 90H22Z"/>',
  micro: '<circle cx="62" cy="34" r="24"/><path d="M42 44L56 58 24 92 10 78Z"/>',
  mascota: '<path d="M16 40L20 8 40 24Q50 20 60 24L80 8 84 40Q96 90 50 90T16 40Z"/>',
};
const icono = (parte, color = '#fff') => `<svg viewBox="0 0 100 100" fill="${VESTUARIO.colorIcono(color)}">${ICONOS[parte]}</svg>`;

// Cortes de la chaqueta; todos vienen al conseguirla y valen con cualquier color.
const DISENOS = {
  corta: { nombre: 'Corta', icono: ICONOS.chaqueta },
  larga: { nombre: 'Larga', icono: '<path d="M32 8L18 20 8 62H24L30 40 18 96H44L48 22ZM68 8L82 20 92 62H76L70 40 82 96H56L52 22Z"/>' },
  capucha: { nombre: 'Con capucha', icono: '<path d="M30 34Q24 6 50 6T70 34L88 46 82 90H70V58L68 92H32L30 58V90H18L12 46ZM38 32Q50 48 62 32Q60 18 50 18T38 32Z" fill-rule="evenodd"/>' },
  pop: { nombre: 'Estrella del pop', icono: '<path d="M30 22L4 30 14 44 10 62 18 56 22 68 30 56V88H46L44 24ZM70 22L96 30 86 44 90 62 82 56 78 68 70 56V88H54L56 24Z"/>' },
};
const disenoChaqueta = () => Progreso.color('luna-chaqueta-diseno') || 'corta';

function dibujarLuna() {
  const tiene = parte => Progreso.tiene('luna-' + parte);
  const color = parte => Progreso.color('luna-' + parte) || '#f4f2fa';
  const pelo = color('pelo'), falda = color('falda'), botas = color('botas'), chaqueta = color('chaqueta');
  const piel = '#f8cfae', borde = 'stroke="#00000033" stroke-width="2"';
  const lados = s => `<g>${s}</g><g transform="scale(-1 1)">${s}</g>`;
  const diseno = tiene('chaqueta') ? disenoChaqueta() : 'corta';
  // Flecos: la misma línea del brazo, más abajo y cortada en tiras.
  const flecos = d => diseno === 'pop'
    ? `<path d="${d}" transform="translate(0 16)" stroke="${chaqueta}" stroke-width="30" fill="none" pathLength="100" stroke-dasharray="${'2.5 2.5 '.repeat(13)}0 200"/>` : '';
  const hombrera = diseno === 'pop'
    ? `<path d="M24 260Q52 240 72 272Q50 268 30 280Z" fill="#ffd23f" ${borde}/>
       <path d="M48 252l3 7 8 .5-6 5 2 8-7-4.5-7 4.5 2-8-6-5 8-.5Z" fill="#fff"/>` : '';
  const brazo = (d, mano, encima) => flecos(d) +
    `<path d="${d}" stroke="${piel}" stroke-width="22" stroke-linecap="round" stroke-linejoin="round" fill="none"/>` +
    `<path d="${d}" stroke="${tiene('chaqueta') ? chaqueta : '#f4f2fa'}" stroke-width="29" stroke-linecap="round" stroke-linejoin="round" fill="none" pathLength="100" stroke-dasharray="${tiene('chaqueta') ? '82 200' : '25 200'}"/>` +
    encima + mano;
  const trazo = 'stroke="#c98d6f" stroke-width="1.5" stroke-linejoin="round" stroke-linecap="round"';
  // Mano caída: palma, pulgar y dedos.
  const manoSuelta = `<g transform="translate(-52 405) rotate(-15)">
    <path d="M-10-7C-13 2-14 12-12 21Q-11 28-6 26Q-4 31 0 29Q4 32 6 27Q11 27 11 20V10Q17 20 20 15Q22 8 10-7Z" fill="${piel}" ${trazo}/>
    <path d="M-6 15V25M0 15V28M6 14V26" fill="none" ${trazo}/></g>`;
  // Mano del micro: la palma va detrás y los dedos lo rodean por delante.
  const palma = `<path d="M44 256Q60 250 65 263Q68 278 58 284L46 280Z" fill="${piel}" ${trazo}/>`;
  const dedo = d => `<path d="${d}" fill="none" stroke="#c98d6f" stroke-width="9" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${piel}" stroke-width="6.5" stroke-linecap="round"/>`;
  const dedos = ['M58 259L39 263', 'M60 266L41 270', 'M61 273L43 277', 'M60 280L46 283', 'M59 256Q52 247 44 250'].map(dedo).join('');

  return `<svg class="escena" viewBox="-165 45 350 665">
  <ellipse cx="0" cy="687" rx="130" ry="17" fill="#0005"/>
  <path class="coleta" d="M15 100C95 30 160 100 135 200C115 280 150 340 185 370C95 380 70 300 80 230C88 160 70 125 30 125Z" fill="${pelo}" ${borde}/>
  ${lados(`<path d="M6 408Q10 500 16 560L18 640H40L44 560Q58 480 52 408Z" fill="#332e55"/>
    <path d="M14 570Q30 580 47 570L44 652Q66 660 70 676Q70 686 58 686H16Q10 686 11 674Z" fill="${botas}" ${borde}/>`)}
  ${diseno === 'capucha' ? `<path d="M-50 268Q-90 226-58 208Q0 190 58 208Q90 226 50 268Z" fill="${chaqueta}" ${borde}/>` : ''}
  <path d="M-16 225H16L19 272H-19Z" fill="${piel}"/>
  <path d="${tiene('chaqueta') ? 'M-24 263L-12 258Q0 276 12 258L24 263' : 'M-46 262Q-32 256-18 255Q0 278 18 255Q32 256 46 262'}L34 345H-34Z" fill="#f4f2fa" ${borde}/>
  <path d="M-34 340H34L70 450Q0 476-70 450Z" fill="${falda}" ${borde}/>
  <path d="M-18 356L-34 456M18 356L34 456M0 356V462" stroke="#0002" stroke-width="4"/>
  <path d="M-35 338H35V354H-35Z" fill="#332e55"/>
  ${!tiene('chaqueta') ? ''
    : diseno === 'larga' ? lados(`<path d="M10 257L48 263 44 345 92 540Q70 562 46 556L22 362 18 292Z" fill="${chaqueta}" ${borde}/>
        <path d="M11 258L30 296 19 300Z" fill="#fff6" ${borde}/>`)
    : diseno === 'capucha' ? `<path d="M-48 262L-16 255Q0 276 16 255L48 262 40 358H-40Z" fill="${chaqueta}" ${borde}/>
        <path d="M0 268V358M-28 322H28L34 346H-34Z" stroke="#0004" stroke-width="3" fill="none"/>
        ${lados('<path d="M9 264L13 310" stroke="#fff" stroke-width="3.5" stroke-linecap="round"/><circle cx="13" cy="313" r="4" fill="#fff"/>')}`
    : lados(`<path d="M10 257L48 263 40 350 16 352 20 292Z" fill="${chaqueta}" ${borde}/>`)}
  ${brazo('M-42 274L-68 345L-52 405', manoSuelta, `<g transform="scale(-1 1)">${hombrera}</g>`)}
  <g class="cabeza">
  <path d="M-58 162C-60 95 60 95 58 162C58 205 30 245 0 250C-30 245-58 205-58 162Z" fill="${piel}"/>
  <g class="ojos">${lados(`<path d="M10 180Q25 167 42 178Q28 192 10 180Z" fill="#fff"/><circle cx="25" cy="179" r="7.5" fill="#0f8a8a"/>
    <circle cx="25" cy="179" r="3.6" fill="#140d20"/><path d="M8 180Q24 164 45 176L49 171" stroke="#241530" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <path d="M11 160Q27 151 45 158" stroke="#6a3f35" stroke-width="3" fill="none" stroke-linecap="round"/>
    <ellipse cx="34" cy="204" rx="13" ry="7" fill="#f2738a" opacity=".35"/>`)}
  <circle cx="28" cy="176" r="2.4" fill="#fff"/><circle cx="-22" cy="176" r="2.4" fill="#fff"/></g>
  <path d="M2 192Q7 205-2 207" stroke="#b9775c" stroke-width="2.5" fill="none"/>
  <path d="M-17 220Q0 226 17 220Q0 240-17 220Z" fill="#b8415e"/>
  <path d="M-62 185C-78 80-25 76 10 82C55 85 75 120 62 190C55 150 50 128 38 118C20 148-20 160-44 150C-52 160-57 170-62 185Z" fill="${pelo}" ${borde}/>
  <ellipse cx="28" cy="96" rx="19" ry="10" fill="#ff5fa2" transform="rotate(30 28 96)"/></g>
  <g class="brazo-micro">
  ${brazo('M42 274L84 318L52 268', palma, `<g transform="rotate(30 42 274) translate(14 -3)">${hombrera}</g>`)}
  ${tiene('micro') ? `<path d="M50 285L36 236" stroke="#d9d9e8" stroke-width="12" stroke-linecap="round"/>
    <circle cx="33" cy="228" r="16" fill="${color('micro')}" ${borde}/>
    <path d="M90 218Q108 240 90 264M108 202Q138 240 108 280" stroke="${color('micro')}" stroke-width="6" fill="none" stroke-linecap="round"/>` : ''}
  ${dedos}
  </g>
  ${tiene('mascota') ? `<g transform="translate(-125 612)"><g fill="${color('mascota')}" ${borde}>
    <path d="M-32 4L-30-40-6-20Q0-22 6-20L30-40 32 4Q44 66 0 66T-32 4Z"/></g>
    <circle cx="-12" cy="12" r="7" fill="#241530"/><circle cx="12" cy="12" r="7" fill="#241530"/>
    <circle cx="-10" cy="9" r="2.5" fill="#fff"/><circle cx="14" cy="9" r="2.5" fill="#fff"/>
    <path d="M-9 28Q0 38 9 28" stroke="#241530" stroke-width="3" fill="none"/></g>` : ''}
  </svg>`;
}

const PERSONAJES = { luna: { nombre: 'Luna', dibujar: () => VESTUARIO.vestir(dibujarLuna()) } };
