// Luna's designs and finishes, one set per prize. Validated in prueba-camerino.html.
const VESTUARIO = (() => {
let P; const B = 'stroke="#00000033" stroke-width="2"';
const forma = d => `<path d="${d}" fill="${P}" ${B}/>`;
const brillo = d => `<path d="${d}" stroke="#fff5" stroke-width="3" fill="none" stroke-linecap="round"/>`;
const goma = (x, y, giro) => `<ellipse cx="${x}" cy="${y}" rx="17" ry="9" fill="#ff5fa2" transform="rotate(${giro} ${x} ${y})"/>`;
const espejo = s => `${s}<g transform="scale(-1 1)">${s}</g>`;

// Trenza: eslabones alternos a lo largo de una curva, cada vez más finos.
const trenza = () => {
  let s = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = -60 - Math.sin(t * Math.PI) * 10 + t * 18, y = 224 + i * 20, r = 18 - i;
    s += `<ellipse cx="${x - 5}" cy="${y}" rx="${r * .72}" ry="${r}" transform="rotate(-32 ${x - 5} ${y})" fill="${P}" ${B}/>
      <ellipse cx="${x + 6}" cy="${y + 9}" rx="${r * .72}" ry="${r}" transform="rotate(32 ${x + 6} ${y + 9})" fill="${P}" ${B}/>`;
  }
  return s + goma(-42, 397, 0) + forma('M-50 400Q-62 428-52 450Q-42 434-40 446Q-28 426-36 400Z');
};

const opciones = () => [
  { nombre: 'A · Coleta alta' },
  { nombre: 'B · Dos coletas',
    detras: espejo(forma('M42 112C100 80 140 130 128 200C118 260 132 310 152 350C100 352 78 300 84 240C90 180 74 150 48 142Z') + brillo('M72 118C112 130 112 180 106 230')),
    delante: espejo(goma(50, 116, 48)) },
  { nombre: 'C · Suelto largo',
    detras: forma('M-60 140C-62 60 62 60 60 140C96 190 66 240 94 290C112 340 82 370 98 420Q72 412 60 430Q40 414 0 420Q-40 414-60 430Q-72 412-98 420C-82 370-112 340-94 290C-66 240-96 190-60 140Z') + espejo(brillo('M66 200C58 260 88 320 74 400')),
    delante: espejo(forma('M52 140C70 180 58 225 68 265C74 300 60 320 66 345C40 320 48 285 46 250C44 215 52 180 44 150Z')) },
  { nombre: 'D · Trenza de lado',
    detras: forma('M-62 150C-66 70 66 70 62 150C68 190 62 220 48 235H-48C-66 215-70 185-62 150Z'),
    delante: trenza() },
];
P = '#17c3b2';
const PEINADOS = opciones();
const ICONOS_PELO = {
  0: '<path d="M20 70C14 30 34 16 50 18C60 4 90 10 90 46C90 66 82 76 94 90C70 90 66 70 70 50C68 38 62 34 56 34C42 34 30 44 34 72Z"/>',
  1: '<path d="M30 60C28 24 72 24 70 60C62 40 38 40 30 60ZM32 28C8 20 6 50 10 64C12 76 8 82 2 88C28 88 30 66 24 52C22 40 26 34 34 36ZM68 28C92 20 94 50 90 64C88 76 92 82 98 88C72 88 70 66 76 52C78 40 74 34 66 36Z"/>',
  2: '<path d="M50 8C14 8 24 56 10 92Q30 82 36 92C34 70 30 46 38 34Q54 42 62 30C72 46 66 70 64 92Q70 82 90 92C76 56 86 8 50 8Z"/>',
  3: '<path d="M56 10C28 8 20 30 24 52L40 36Q60 40 72 28C70 16 66 12 56 10Z"/><ellipse cx="30" cy="54" rx="11" ry="9"/><ellipse cx="34" cy="68" rx="10" ry="8"/><ellipse cx="32" cy="80" rx="9" ry="7"/><path d="M30 86L22 98H40L36 86Z"/>',
};

const COMBOS = {
  'puntas-morado': { nombre: 'Turquesa con puntas moradas', tipo: 'puntas', c: ['#17c3b2', '#8a5cff'] },
  'puntas-rosa':   { nombre: 'Rubio con puntas rosas', tipo: 'puntas', c: ['#ffd76a', '#ff5fa2'] },
  'puntas-fuego':  { nombre: 'Rojo con puntas naranjas', tipo: 'puntas', c: ['#d42a3a', '#ffb01f'] },
  'puntas-hielo':  { nombre: 'Azul con puntas blancas', tipo: 'puntas', c: ['#3d6bff', '#e8fbff'] },
  'mechas-rosa':   { nombre: 'Morado con mechas rosas', tipo: 'mechas', c: ['#6a3fd0', '#ff5fa2'] },
  'mitad':         { nombre: 'Mitad rosa, mitad turquesa', tipo: 'mitad', c: ['#ff5fa2', '#17c3b2'] },
  'arco':          { nombre: 'Arcoíris', tipo: 'puntas', c: ['#ff5fa2', '#ffb01f', '#5ccf4a', '#3d8bff', '#8a5cff'] },
};
const paradas = c => c.map((col, i) => `<stop offset="${i / (c.length - 1)}" stop-color="${col}"/>`).join('');
const corte = (a, b) => `<stop offset=".5" stop-color="${a}"/><stop offset=".5" stop-color="${b}"/>`;
const degradado = (id, coords, dentro) => `<linearGradient id="${id}" ${coords}>${dentro}</linearGradient>`;
const rayas = (id, [base, mecha], unidades, ancho) => `<pattern id="${id}" ${unidades} width="${ancho}" height="${ancho}" patternTransform="rotate(12)">
  <rect width="${ancho}" height="${ancho}" fill="${base}"/><rect width="${ancho * .22}" height="${ancho}" fill="${mecha}"/></pattern>`;
// Tres versiones: en la figura, reflejada (lado izquierdo) y en botones e iconos.
const defs = Object.entries(COMBOS).map(([id, { tipo, c }]) => {
  const fijo = 'patternUnits="userSpaceOnUse"', espacio = 'gradientUnits="userSpaceOnUse"';
  if (tipo === 'mechas') return rayas(id, c, fijo, 30) + rayas(id + '-e', c, fijo, 30) + rayas(id + '-i', c, fijo, 14);
  if (tipo === 'mitad') return degradado(id, `${espacio} x1="-1" x2="1" y1="0" y2="0"`, corte(c[0], c[1]))
    + degradado(id + '-e', `${espacio} x1="-1" x2="1" y1="0" y2="0"`, corte(c[1], c[0]))
    + degradado(id + '-i', '', corte(c[0], c[1]));
  const figura = `${espacio} x1="0" x2="0" y1="${c.length > 2 ? 100 : 170}" y2="${c.length > 2 ? 380 : 340}"`;
  return degradado(id, figura, paradas(c)) + degradado(id + '-e', figura, paradas(c)) + degradado(id + '-i', 'x1="0" x2="0" y1="0" y2="1"', paradas(c));
}).join('');
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defs}</defs></svg>`);

const BORDE = 'stroke="#00000033" stroke-width="2"';
const volante = (y, ancho, alto, ondas, color, velo) => {
  const paso = ancho * 2 / ondas;
  let d = `M-34 ${y}H34L${ancho} ${y + alto}`;
  for (let i = 1; i <= ondas; i++) d += `Q${ancho - paso * (i - .5)} ${y + alto + 18} ${ancho - paso * i} ${y + alto}`;
  return `<path d="${d}Z" fill="${color}" ${BORDE}/>` + (velo ? `<path d="${d}Z" fill="#fff" opacity="${velo}"/>` : '');
};
const estrella = (x, y, k, color) => `<path transform="translate(${x} ${y}) scale(${k})" d="M0-18L5-6 18-5 8 3 11 16 0 9-11 16-8 3-18-5-5-6Z" fill="${color}" stroke="#00000055" stroke-width="1.5"/>`;
const FALDAS = [
  { nombre: 'Tableada', icono: '<path d="M30 20H70L90 80Q50 96 10 80Z"/>' },
  { nombre: 'Tutú', icono: '<path d="M34 24H66L96 66Q88 80 80 70Q72 86 62 74Q50 90 38 74Q28 86 20 70Q12 80 4 66Z"/>',
    dibujar: c => volante(340, 98, 84, 7, c) + volante(340, 86, 60, 6, c, .25) + volante(340, 70, 34, 5, c, .45) },
  { nombre: 'Asimétrica con cadena', icono: '<path d="M30 18H70L84 60 92 92Q56 74 10 58Z"/>',
    dibujar: c => `<path d="M-34 340H34L60 420 78 510Q30 456-66 424Z" fill="${c}" ${BORDE}/>
      <path d="M-14 356L-30 432M10 356L34 452M26 356L62 482" stroke="#0002" stroke-width="4" fill="none"/>
      <path d="M-30 354Q-6 420 32 354M-30 354Q-14 392 18 354" stroke="#e8e8f5" stroke-width="5" stroke-linecap="round" stroke-dasharray="1 8" fill="none"/>` },
  { nombre: 'Pantalón corto', icono: '<path d="M24 20H76L90 80H58L50 48 42 80H10Z"/>',
    dibujar: c => `<path d="M-36 340H36L56 430H12L0 392L-12 430H-56Z" fill="${c}" ${BORDE}/>
      <path d="M-55 418H-14M55 418H14M-22 358Q-26 374-42 376M22 358Q26 374 42 376" stroke="#0003" stroke-width="3" fill="none"/>`,
    encima: estrella(0, 346, .9, '#ffd23f') },
];

const FORMA_BOTA = (d, c) => `<path d="${d}" fill="${c}" ${BORDE}/>`;
const BOTAS = [
  { nombre: 'Botines', icono: '<path d="M26 34H54V62L74 70Q86 78 80 88H26Z"/>' },
  { nombre: 'Altas', icono: '<path d="M26 6H56L52 62 72 70Q84 78 78 90H26Z"/>',
    dibujar: c => FORMA_BOTA('M10 498Q31 512 54 498Q52 540 45 570L44 652Q66 660 70 676Q70 686 58 686H16Q10 686 11 674L14 570Z', c)
      + '<path d="M10 504Q31 518 53 504" stroke="#fff9" stroke-width="5" fill="none"/>' },
  { nombre: 'De plataforma', icono: '<path d="M26 18H54V52L80 60V68H22Z"/><path d="M20 72H84V92H20Z"/>',
    dibujar: c => FORMA_BOTA('M14 556Q30 566 47 556L45 630Q66 638 71 654V662H11Z', c)
      + '<path d="M9 660H73V682Q73 688 66 688H15Q9 688 9 682Z" fill="#241a3d" stroke="#fff5" stroke-width="2"/><path d="M10 674H72" stroke="#ffd23f" stroke-width="4"/>'
      + '<path d="M16 586H45M16 606H45" stroke="#fff9" stroke-width="5"/>' },
  { nombre: 'Deportivas altas', icono: '<path d="M22 28H52L56 54 82 64Q92 72 86 82H20Z"/><path d="M18 86H88V94H18Z"/>',
    dibujar: c => FORMA_BOTA('M15 600Q30 610 45 600L44 648Q68 654 72 672V676H11Z', c)
      + '<path d="M10 674H73Q75 688 60 688H18Q10 688 10 680Z" fill="#fff" stroke="#0004" stroke-width="2"/>'
      + '<path d="M22 622L40 630M40 622L22 630M23 638L41 646M41 638L23 646" stroke="#fff" stroke-width="3" stroke-linecap="round"/>' },
];

const parada = (p, color, a) => `<stop offset="${p}" stop-color="${color}" stop-opacity="${a}"/>`;
const mosaico = (id, w, h, dentro, extra = '') => `<pattern id="tex-${id}" patternUnits="userSpaceOnUse" width="${w}" height="${h}" ${extra}>${dentro}</pattern>`;
const brillo4 = (x, y, r) => `<path d="M${x} ${y - r}Q${x} ${y} ${x + r} ${y}Q${x} ${y} ${x} ${y + r}Q${x} ${y} ${x - r} ${y}Q${x} ${y} ${x} ${y - r}Z" fill="#fff"/>`;
const TEXTURAS = {
  lisa: { nombre: 'Lisa', def: '' },
  charol: { nombre: 'Charol brillante', def: `<linearGradient id="tex-charol" x1="0" x2="1" y1="0" y2=".25">${parada(0, '#000', .25)}${parada(.18, '#fff', .15)}${parada(.28, '#fff', .85)}${parada(.38, '#fff', .05)}${parada(.7, '#000', .15)}${parada(.85, '#fff', .45)}${parada(1, '#000', .35)}</linearGradient>` },
  purpurina: { nombre: 'Purpurina', def: mosaico('purpurina', 26, 26,
    brillo4(6, 7, 6) + brillo4(19, 19, 4.5) + [[17, 4, 1.8], [3, 19, 1.5], [12, 15, 1.2], [23, 11, 1.4], [10, 24, 1.8]].map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#fff"/>`).join('')
    + [[22, 24], [13, 3], [2, 11]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#0006"/>`).join('')) },
  metal: { nombre: 'Metalizada', def: `<linearGradient id="tex-metal" x1="0" x2=".5" y1="0" y2="1">${parada(0, '#fff', .8)}${parada(.22, '#000', .3)}${parada(.42, '#fff', .7)}${parada(.6, '#000', .35)}${parada(.8, '#fff', .55)}${parada(1, '#000', .35)}</linearGradient>` },
  tachuelas: { nombre: 'Tachuelas', def: mosaico('tachuelas', 17, 24,
    [[5, 6], [13.5, 18]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="3.8" fill="#e4e4f0" stroke="#3a3556" stroke-width="1.4"/><circle cx="${x - 1}" cy="${y - 1}" r="1.2" fill="#fff"/>`).join('')) },
  escamas: { nombre: 'Escamas de dragón', def: mosaico('escamas', 20, 20,
    '<path d="M0 0Q0 12 10 12T20 0M-10 10Q-10 22 0 22T10 10Q10 22 20 22T30 10" fill="none" stroke="#0007" stroke-width="2.2"/><path d="M4 4Q6 8 10 9M14 14Q16 18 20 19" fill="none" stroke="#fff9" stroke-width="1.8"/>') },
  llamas: { nombre: 'Llamas', def: mosaico('llamas', 24, 190,
    '<path d="M0 190V122Q9 138 8 112Q8 86 18 66Q13 98 22 112Q27 108 24 92Q30 108 24 128V190Z" fill="#ffd23f"/><path d="M0 190V148Q9 156 11 138Q13 126 17 118Q16 140 24 150V190Z" fill="#ff7a1f"/>', 'x="0" y="500"') },
};

const defsTex = Object.values(TEXTURAS).map(t => t.def).join('');
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defsTex}</defs></svg>`);

const FIGURAS = {
  estrella: 'M0-18L5-6 18-5 8 3 11 16 0 9-11 16-8 3-18-5-5-6Z',
  corazon: 'M0 16C-26-2-18-22 0-8C18-22 26-2 0 16Z',
  rayo: 'M4-22L-14 3H-2L-7 22 14-5H2L10-22Z',
};
const figura4 = (f, x, y, k, c, giro = 0) => `<path transform="translate(${x} ${y}) rotate(${giro}) scale(${k})" d="${FIGURAS[f]}" fill="${c}" stroke="#00000055" stroke-width="${1.8 / k}"/>`;
const lanzados = (f, c) => figura4(f, 98, 240, .8, c, -10) + figura4(f, 128, 210, 1, c, 15) + figura4(f, 130, 272, .65, c, -20);
const MICROS = [
  { nombre: 'Clásico (ondas)', icono: '<circle cx="62" cy="34" r="24"/><path d="M42 44L56 58 24 92 10 78Z"/>' },
  ...[['estrella', 'Estrella', 1.35], ['corazon', 'Corazón', 1.25], ['rayo', 'Rayo', 1.15]].map(([f, nombre, k]) => ({
    nombre, cabeza: c => figura4(f, 33, 224, k, c), lanza: c => lanzados(f, c),
    icono: `<path transform="translate(62 36) scale(1.7)" d="${FIGURAS[f]}"/><path d="M40 48L52 60 22 92 10 80Z"/>`,
  })),
];

const azulejos = Array.from({ length: 16 }, (_, i) => `<rect x="${i % 4 * 7}" y="${(i / 4 | 0) * 7}" width="6" height="6" fill="${i % 3 ? '#fff' : '#000'}" opacity="${[.85, .15, .4, .6, .1, .3][i % 6]}"/>`).join('');
const ACABADOS = {
  liso: { nombre: 'Liso' },
  purpurina: { nombre: 'Purpurina', relleno: 'tex-purpurina' },
  disco: { nombre: 'Bola de discoteca', relleno: 'tex-disco' },
  cromado: { nombre: 'Cromado', relleno: 'tex-metal' },
  neon: { nombre: 'Neón' },
  arco: { nombre: 'Arcoíris', relleno: 'tex-arco' },
  galaxia: { nombre: 'Galaxia', relleno: 'tex-galaxia' },
};
const defsMicro = mosaico('disco', 28, 28, azulejos)
  + `<linearGradient id="tex-arco" x1="0" x2="1" y1="0" y2="1">${['#ff4d8d', '#ffb01f', '#ffe84a', '#5ccf4a', '#3d8bff', '#8a5cff'].map((c, i) => parada(i / 5, c, 1)).join('')}</linearGradient>`
  + `<linearGradient id="tex-cielo" x1="0" x2="1" y1="0" y2="1">${parada(0, '#2a1670', 1)}${parada(.5, '#a83fc4', 1)}${parada(1, '#1f7fb8', 1)}</linearGradient>`
  + mosaico('galaxia', 34, 34, '<rect width="34" height="34" fill="#3a1d80"/><circle cx="8" cy="24" r="13" fill="#b43fc4" opacity=".75"/><circle cx="27" cy="9" r="11" fill="#1f8fc4" opacity=".7"/>'
    + brillo4(10, 8, 5) + brillo4(25, 25, 3.5) + '<circle cx="19" cy="17" r="1.3" fill="#fff"/><circle cx="4" cy="16" r="1" fill="#fff"/><circle cx="30" cy="19" r="1" fill="#fff"/>');
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${defsMicro}</defs></svg>`);

const TINTA = '#241530', LINEA = 'stroke="#00000045" stroke-width="2" stroke-linejoin="round"';
const trozo = (d, c, extra = '') => `<path d="${d}" fill="${c}" ${LINEA} ${extra}/>`;
const plano = (d, c, o = 1) => `<path d="${d}" fill="${c}" opacity="${o}"/>`;
const raya = (d, ancho = 2, c = TINTA, o = 1) => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${ancho}" stroke-linecap="round" stroke-linejoin="round" opacity="${o}"/>`;
const par = dibujo => `${dibujo}<g transform="scale(-1 1)">${dibujo}</g>`;
const ojos = (x, y, iris) => [-x, x].map(cx =>
  `<ellipse cx="${cx}" cy="${y}" rx="8.5" ry="9.5" fill="#fff"/><ellipse cx="${cx}" cy="${y + .5}" rx="6.8" ry="8.3" fill="${iris}"/><ellipse cx="${cx}" cy="${y + 1}" rx="3.6" ry="6" fill="${TINTA}"/>`
  + `<circle cx="${cx + 2.6}" cy="${y - 3.5}" r="2.6" fill="#fff"/><circle cx="${cx - 2}" cy="${y + 4}" r="1.2" fill="#fff"/>`
  + raya(`M${cx - 9} ${y - 2}Q${cx} ${y - 14} ${cx + 9} ${y - 2}`, 2.6)).join('');
const patas = c => par(trozo('M4 52Q2 72 6 76Q14 82 24 76Q26 70 20 66L18 44Z', c) + raya('M11 72V78M17 72V78', 1.5, TINTA, .45));

const MASCOTAS = [
  { nombre: 'Gato', icono: '<path d="M16 40L20 8 40 24Q50 20 60 24L80 8 84 40Q96 90 50 90T16 40Z"/>', dibuja: c =>
    // cola
    trozo('M24 70Q62 76 58 40Q56 24 66 16Q50 14 46 34Q44 58 22 58Z', c)
    + plano('M66 16Q52 15 48 27Q56 25 58 30Q59 22 66 16Z', '#fff', .8)
    + trozo('M-22 12Q-36 40-28 66Q-22 78 0 76Q22 78 28 66Q36 40 22 12Z', c)
    + plano('M-12 22Q-18 44-8 62L0 54 8 62Q18 44 12 22Z', '#fff', .85)
    + patas(c)
    + trozo('M-34-14L-34-56Q-22-50-14-38Q0-43 14-38Q22-50 34-56L34-14Q44 2 30 14Q16 26 0 26T-30 14Q-44 2-34-14Z', c)
    + par(plano('M29-47L28-27 17-36Z', '#ff9ec0'))
    + par(raya('M30-6L40-9M31 1L41 2', 1.8, TINTA, .35))
    + raya('M-6-34L-4-24M0-36V-23M6-34L4-24', 3, TINTA, .3)
    + plano('M0 2Q-20 4-16 14Q-8 24 0 20Q8 24 16 14Q20 4 0 2Z', '#fff', .9)
    + ojos(14, -9, '#5ccf4a')
    + plano('M-4 4H4L0 9Z', '#e8607e') + raya('M0 9Q-2 15-8 13M0 9Q2 15 8 13')
    + par(raya('M13 9L42 6M13 13L40 17', 1.3, TINTA, .55))
    + raya('M-18 24Q0 34 18 24', 6, '#ff4d8d') + `<circle cx="0" cy="33" r="5.5" fill="#ffd23f" ${LINEA}/>` },
  { nombre: 'Zorro', icono: '<path d="M10 10L38 28H62L90 10 84 54 50 90 16 54Z"/>', dibuja: c =>
    trozo('M18 72Q66 84 68 44Q70 16 50 4Q54 28 40 42Q30 52 18 54Z', c)
    + plano('M50 4Q66 14 68 36Q58 30 54 36Q52 28 46 30Q55 18 50 4Z', '#fff', .95)
    + trozo('M-18 12Q-32 42-26 66Q-20 78 0 76Q20 78 26 66Q32 42 18 12Z', c)
    + plano('M-14 18Q-20 34-10 38L-12 48-4 46 0 62 4 46 12 48 10 38Q20 34 14 18Z', '#fff', .95)
    + patas(c) + par(plano('M5 66Q4 74 7 76Q14 81 23 76Q25 72 21 68Z', TINTA, .75))
    + trozo('M-30-18L-40-62Q-22-54-12-38Q0-42 12-38Q22-54 40-62L30-18L46 0Q34 2 30 8Q16 22 0 28Q-16 22-30 8Q-34 2-46 0Z', c)
    + par(plano('M34-53L27-26 16-37Z', TINTA, .7))
    + plano('M-46 0Q-26-6-14 0Q-6 4 0-6Q6 4 14 0Q26-6 46 0Q34 2 30 8Q16 22 0 28Q-16 22-30 8Q-34 2-46 0Z', '#fff', .95)
    + ojos(15, -12, '#ffb01f')
    + `<ellipse cx="0" cy="14" rx="5.5" ry="4" fill="${TINTA}"/>` + raya('M0 17Q-1 23-8 21M0 17Q1 23 8 21') },
  { nombre: 'Dragón bebé', icono: '<path d="M30 12L40 30H60L70 12 74 40Q90 58 74 66L96 48 90 86 66 82Q50 96 34 82L10 86 4 48 26 66Q10 58 26 40Z"/>', dibuja: c =>
    par(trozo('M16 20Q44-8 66-2Q58 8 62 20Q52 16 48 28Q40 24 34 36L18 42Z', c)
      + plano('M22 22Q42 4 58 2Q52 10 56 16Q48 14 44 24Q38 20 32 32L22 34Z', '#fff', .4) + raya('M18 30L58 2M20 32L46 26', 1.5, TINTA, .35))
    + trozo('M18 68Q48 82 60 62L72 60 66 46 56 56Q44 66 22 56Z', c)
    + trozo('M-22 12Q-36 40-28 66Q-22 78 0 76Q22 78 28 66Q36 40 22 12Z', c)
    + plano('M-14 20Q-22 50-12 70Q0 76 12 70Q22 50 14 20Z', '#ffe9b0') + raya('M-15 34Q0 40 15 34M-17 46Q0 52 17 46M-15 58Q0 64 15 58', 1.8, '#c89b4a')
    + patas(c)
    + par(trozo('M14-34Q18-56 34-62Q30-48 30-30Z', '#ffe9b0'))
    + trozo('M-8-38L0-56 8-38Z', '#ffe9b0')
    + par(trozo('M26-16L50-26 44-12 52-4 30 4Z', c))
    + trozo('M0-42Q34-42 34-10Q34 4 26 10Q30 26 0 26T-26 10Q-34 4-34-10Q-34-42 0-42Z', c)
    + plano('M0 0Q-26 2-22 14Q-16 26 0 24Q16 26 22 14Q26 2 0 0Z', '#fff', .35)
    + ojos(14, -14, '#ff8a1f')
    + par(`<ellipse cx="6" cy="6" rx="2" ry="2.8" fill="${TINTA}" opacity=".7"/>`)
    + raya('M-14 14Q0 23 14 14') + plano('M-10 16L-7 22-4 18Z', '#fff') },
  { nombre: 'Conejo', icono: '<path d="M30 46Q14 6 30 4T46 40H54Q54 4 70 4T70 46Q88 58 82 76T50 94 18 76 30 46Z"/>', dibuja: c =>
    `<circle cx="30" cy="62" r="14" fill="#fff" ${LINEA}/>`
    + trozo('M-18 14Q-34 44-28 66Q-22 78 0 76Q22 78 28 66Q34 44 18 14Z', c)
    + `<ellipse cx="0" cy="50" rx="15" ry="22" fill="#fff" opacity=".85"/>`
    + patas(c)
    // una oreja tiesa y otra doblada
    + trozo('M-26-26Q-42-82-24-88Q-6-86-8-34Z', c) + plano('M-23-34Q-33-74-23-79Q-13-76-15-38Z', '#ff9ec0')
    + trozo('M8-34Q8-76 28-76Q44-72 52-46Q46-36 36-46Q32-58 28-56Q24-48 26-26Z', c) + plano('M14-38Q14-68 26-69Q32-68 34-62Q22-58 20-36Z', '#ff9ec0')
    + trozo('M0-38Q30-38 32-10Q44 6 26 16Q14 26 0 26T-26 16Q-44 6-32-10Q-30-38 0-38Z', c)
    + ojos(14, -10, '#8a5cff')
    + par(`<ellipse cx="25" cy="6" rx="6" ry="4" fill="#ff6fa0" opacity=".45"/>`)
    + plano('M-5 3Q0 1 5 3L0 9Z', '#e8607e') + raya('M0 9Q-2 14-8 12M0 9Q2 14 8 12')
    + `<path d="M-4 14H4V20H-4Z" fill="#fff" ${LINEA}/>` + raya('M0 14V20', 1) },
];

const PELAJES = {
  liso: { nombre: 'Liso' },
  atigrado: { nombre: 'Atigrado', relleno: 'tex-tigre' },
  manchas: { nombre: 'Manchas', relleno: 'tex-manchas' },
  leopardo: { nombre: 'Leopardo', relleno: 'tex-leopardo' },
  purpurina: { nombre: 'Purpurina', relleno: 'tex-purpurina' },
  arco: { nombre: 'Arcoíris', relleno: 'tex-arco' },
  galaxia: { nombre: 'Galaxia', relleno: 'tex-cielo', encima: 'tex-estrellas' },
};
const mota = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="${r}" ry="${r * .75}" fill="#b06a20" opacity=".55"/>`
  + `<path d="M${x - r - 1} ${y + 1}Q${x - r} ${y - r - 1} ${x + 1} ${y - r - 1}M${x + r + 1} ${y}Q${x + r} ${y + r + 1} ${x - 1} ${y + r}" fill="none" stroke="#2a1608" stroke-width="2.6" stroke-linecap="round" opacity=".8"/>`;
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${
  mosaico('tigre', 26, 22, '<path d="M0 3Q10 5 17 10Q8 10 0 9ZM26 13Q18 14 11 19Q20 20 26 19Z" fill="#241530" opacity=".6"/>')
  + mosaico('manchas', 46, 46, '<path d="M4 8Q14 0 20 9T14 22Q2 24 3 16ZM28 28Q40 24 42 34T30 43Q22 40 28 28Z" fill="#3a2418" opacity=".65"/><circle cx="36" cy="10" r="4.5" fill="#fff" opacity=".8"/><circle cx="10" cy="36" r="5.5" fill="#fff" opacity=".8"/>')
  + mosaico('leopardo', 30, 30, mota(8, 8, 4.5) + mota(23, 22, 5))
  + mosaico('estrellas', 34, 34, brillo4(10, 8, 5) + brillo4(25, 25, 3.5) + '<circle cx="19" cy="17" r="1.3" fill="#fff"/><circle cx="4" cy="26" r="1" fill="#fff"/><circle cx="29" cy="8" r="1" fill="#fff"/>')}</defs></svg>`);

// Choices are stored next to the colours: "<prize>-diseno" and "<prize>-acabado".
const DISENOS_DE = { 'luna-pelo': PEINADOS, 'luna-falda': FALDAS, 'luna-botas': BOTAS, 'luna-micro': MICROS, 'luna-mascota': MASCOTAS };
const ACABADOS_DE = { 'luna-botas': TEXTURAS, 'luna-micro': ACABADOS, 'luna-mascota': PELAJES };
const indice = id => Number(Progreso.color(id + '-diseno')) || 0;
const acabadoDe = id => Progreso.color(id + '-acabado') || Object.keys(ACABADOS_DE[id])[0];

const disenos = id => {
	if (id === 'luna-chaqueta') {
		return Object.entries(DISENOS).map(([valor, d]) => ({ valor, nombre: d.nombre, icono: d.icono, activo: valor === disenoChaqueta() }));
	}
	return (DISENOS_DE[id] || []).map((d, i) => ({ valor: i, nombre: d.nombre, activo: i === indice(id),
		icono: id === 'luna-pelo' ? ICONOS_PELO[i] : d.icono }));
};

const muestra = (dentro, vista = '0 0 44 44') => `<svg viewBox="${vista}">${dentro}</svg>`;
const fondo = (relleno, y = 0) => `<rect y="${y}" width="44" height="44" fill="${relleno}"/>`;

const muestraAcabado = (id, clave, opcion, base) => {
	if (id === 'luna-botas') {
		const llamas = '<path transform="translate(1 500)" d="M4 44Q2 26 12 14Q11 26 18 29Q17 14 27 2Q27 18 34 24Q38 20 37 12Q46 28 40 44Z" fill="#ff8c2b"/>';
		return muestra(fondo(base, 500) + (clave === 'lisa' ? '' : clave === 'llamas' ? llamas : fondo(`url(#tex-${clave})`, 500)), '0 500 44 44');
	}
	if (clave === 'neon') {
		return muestra(`${fondo('#140d2e')}<circle cx="22" cy="22" r="11" fill="#fff" stroke="${base}" stroke-width="6" style="filter:drop-shadow(0 0 4px ${base})"/>`);
	}
	const capas = [opcion.relleno, opcion.encima].filter(Boolean);
	return muestra(fondo(base) + capas.map(t => fondo(`url(#${t})`)).join(''));
};

// Extra swatches shown after the plain colours of each prize.
const muestras = (id, base) => {
	if (id === 'luna-pelo') {
		return Object.entries(COMBOS).map(([clave, combo]) => ({ color: `url(#${clave})`, nombre: combo.nombre,
			svg: muestra(`<rect width="40" height="40" fill="url(#${clave}-i)"/>`, '0 0 40 40') }));
	}
	return Object.entries(ACABADOS_DE[id] || {}).map(([clave, opcion]) => ({ acabado: clave, nombre: opcion.nombre,
		activo: clave === acabadoDe(id), svg: muestraAcabado(id, clave, opcion, base) }));
};

const vestirPelo = caja => {
	const i = indice('luna-pelo');
	if (!PEINADOS[i].detras) return;
	// Shapes are rebuilt so they pick up the chosen colour.
	P = Progreso.color('luna-pelo') || '#f4f2fa';
	const { detras, delante } = opciones()[i];
	const coleta = caja.querySelector('.coleta'), cabeza = caja.querySelector('.cabeza');
	coleta.insertAdjacentHTML('beforebegin', `<g>${detras}</g>`);
	coleta.remove();
	cabeza.querySelector('ellipse[transform^="rotate(30"]').remove();
	cabeza.insertAdjacentHTML('beforeend', delante);
};

const vestirFalda = caja => {
	const falda = FALDAS[indice('luna-falda')];
	if (!falda.dibujar) return;
	const tela = caja.querySelector('path[d^="M-34 340H34L70 450"]');
	const tablas = tela.nextElementSibling, cinturon = tablas.nextElementSibling;
	tela.insertAdjacentHTML('beforebegin', `<g>${falda.dibujar(Progreso.color('luna-falda'))}</g>`);
	tela.remove();
	tablas.remove();
	if (falda.encima) cinturon.insertAdjacentHTML('afterend', falda.encima);
};

const vestirBotas = caja => {
	const bota = BOTAS[indice('luna-botas')];
	const textura = acabadoDe('luna-botas');
	caja.querySelectorAll('path[d^="M14 570"]').forEach(original => {
		let cuerpo = original;
		if (bota.dibujar) {
			original.insertAdjacentHTML('beforebegin', `<g>${bota.dibujar(Progreso.color('luna-botas'))}</g>`);
			cuerpo = original.previousElementSibling.firstElementChild;
			original.remove();
		}
		// The texture goes over the body of the boot, which is its first piece.
		if (textura !== 'lisa') cuerpo.insertAdjacentHTML('afterend', `<path d="${cuerpo.getAttribute('d')}" fill="url(#tex-${textura})"/>`);
	});
};

const vestirMicro = caja => {
	const cabeza = caja.querySelector('circle[cx="33"][cy="228"]');
	if (!cabeza) return;
	const micro = MICROS[indice('luna-micro')], color = Progreso.color('luna-micro');
	if (micro.cabeza) {
		const cambia = (viejo, dentro) => {
			viejo.insertAdjacentHTML('beforebegin', `<g>${dentro}</g>`);
			viejo.remove();
		};
		cambia(cabeza, micro.cabeza(color));
		cambia(caja.querySelector('path[d^="M90 218"]'), micro.lanza(color));
	}
	const acabado = acabadoDe('luna-micro'), { relleno } = ACABADOS[acabado];
	caja.querySelector('.brazo-micro').querySelectorAll('circle[cx="33"][cy="228"], path[transform^="translate("], path[d^="M90 218"]').forEach(pieza => {
		const trazo = pieza.getAttribute('fill') === 'none';
		if (acabado === 'neon') {
			pieza.style.filter = `drop-shadow(0 0 5px ${color}) drop-shadow(0 0 12px ${color})`;
			const centro = pieza.cloneNode();
			centro.style.filter = '';
			if (trazo) { centro.setAttribute('stroke', '#fff'); centro.setAttribute('stroke-width', '2.5'); }
			else { centro.setAttribute('fill', '#fff'); centro.setAttribute('opacity', '.55'); }
			pieza.after(centro);
		} else if (relleno) {
			const capa = pieza.cloneNode();
			capa.setAttribute(trazo ? 'stroke' : 'fill', `url(#${relleno})`);
			pieza.after(capa);
		}
	});
};

const vestirMascota = caja => {
	const sitio = caja.querySelector('g[transform="translate(-125 612)"]');
	if (!sitio) return;
	const color = Progreso.color('luna-mascota');
	sitio.innerHTML = MASCOTAS[indice('luna-mascota')].dibuja(color);
	const { relleno, encima } = PELAJES[acabadoDe('luna-mascota')];
	if (!relleno) return;
	sitio.querySelectorAll(`[fill="${color}"]`).forEach(pieza => {
		[encima, relleno].filter(Boolean).forEach(id => {
			const capa = pieza.cloneNode();
			capa.setAttribute('fill', `url(#${id})`);
			capa.removeAttribute('stroke');
			pieza.after(capa);
		});
	});
};

const vestir = figura => {
	const caja = document.createElement('div');
	caja.innerHTML = figura;
	[vestirPelo, vestirFalda, vestirBotas, vestirMicro, vestirMascota].forEach(paso => paso(caja));
	// Mirrored pieces need the mirrored version of each hair gradient.
	Object.keys(COMBOS).forEach(id => caja.querySelectorAll(`g[transform="scale(-1 1)"] [fill="url(#${id})"]`)
		.forEach(pieza => pieza.setAttribute('fill', `url(#${id}-e)`)));
	return caja.innerHTML;
};

// Small icons need their own copy of the hair combo gradients.
const colorIcono = color => color?.replace(/^url\(#((?:puntas|mechas|mitad|arco$)[\w-]*)\)$/, (todo, id) => id in COMBOS ? `url(#${id}-i)` : todo);

return { vestir, disenos, muestras, colorIcono };
})();
