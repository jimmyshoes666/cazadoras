// Words, sentences and difficulty of each prize. The jacket uses PALABRAS and LECTURAS.

const trazo = 'stroke="#2b1b3d" stroke-width="2" stroke-linejoin="round"';
const forma = (d, color) => `<path d="${d}" fill="${color}" ${trazo}/>`;
const bola = (x, y, r, color) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${color}" ${trazo}/>`;
const caja = (x, y, ancho, alto, color, radio = 4) => `<rect x="${x}" y="${y}" width="${ancho}" height="${alto}" rx="${radio}" fill="${color}" ${trazo}/>`;
const linea = (d, color = '#2b1b3d', grosor = 4) => `<path d="${d}" fill="none" stroke="${color}" stroke-width="${grosor}" stroke-linecap="round"/>`;

const DIBUJO = {
  camisa: forma('M32 14L12 26 4 52 18 58 24 44V90H76V44L82 58 96 52 88 26 68 14 50 26Z', '#3d8bff') + linea('M50 28V88', '#fff', 3),
  tomate: bola(50, 58, 34, '#e8404c') + forma('M50 30L36 16 48 20 50 6 54 20 68 16 56 30 66 36 50 32 34 36Z', '#3fa34d'),
  zapato: forma('M10 40H40L52 56 82 62Q96 66 94 80H10Z', '#8a5cff') + caja(8, 78, 88, 8, '#fff') + linea('M40 48L32 56M48 54L40 62', '#fff', 3),
  conejo: forma('M34 46Q20 8 34 6Q46 10 46 44ZM54 44Q54 10 66 6Q80 8 66 46Z', '#fff') + bola(50, 66, 28, '#fff') + bola(40, 60, 4, '#2b1b3d') + bola(60, 60, 4, '#2b1b3d') + forma('M45 72H55L50 78Z', '#ff5fa2'),
  platano: forma('M20 16L30 12Q36 60 88 62L92 70Q70 94 40 78Q14 60 20 16Z', '#ffd23f'),
  trompeta: linea('M34 50V34M46 50V34M58 50V34', '#b9861a', 7) + linea('M28 60Q30 80 50 78H62Q72 74 68 60', '#f0a81c', 6) + caja(8, 48, 62, 12, '#ffd23f') + forma('M68 48L92 32V76L68 60Z', '#ffd23f'),
  estrella: forma('M50 6L62 36 95 38 69 59 78 92 50 73 22 92 31 59 5 38 38 36Z', '#ffd23f'),
  guitarra: linea('M54 48L82 18', '#7a4a1f', 9) + caja(78, 8, 14, 16, '#7a4a1f') + bola(34, 68, 26, '#e08a2c') + bola(54, 50, 17, '#e08a2c') + bola(42, 61, 8, '#2b1b3d'),
  princesa: forma('M22 90Q16 30 50 26Q84 30 78 90Z', '#ffd23f') + bola(50, 56, 22, '#ffd9b8') + forma('M28 34L30 10 40 22 50 6 60 22 70 10 72 34Z', '#ff5fa2') + bola(42, 56, 3, '#2b1b3d') + bola(58, 56, 3, '#2b1b3d') + linea('M42 67Q50 73 58 67', '#c0392b', 3),
  caracol: forma('M8 82Q6 66 18 62V46H28V66Q40 82 92 82Z', '#8fd694') + linea('M20 48L14 30M26 48L32 30', '#5aa860', 4) + bola(62, 54, 28, '#e08a2c') + linea('M62 54Q72 50 68 64Q54 72 48 56Q46 38 66 36Q86 40 82 62', '#8a4f16', 4),
  campana: forma('M50 12Q74 14 76 48Q78 68 90 76H10Q22 68 24 48Q26 14 50 12Z', '#ffd23f') + bola(50, 84, 9, '#f0a81c') + bola(50, 11, 6, '#f0a81c'),
  paraguas: linea('M50 44V80Q50 92 38 88', '#2b1b3d', 5) + forma('M6 50Q10 10 50 10T94 50Q80 40 72 50Q61 40 50 50Q39 40 28 50Q20 40 6 50Z', '#ff5fa2'),
  telefono: caja(28, 6, 44, 88, '#5a4a8a', 10) + caja(33, 16, 34, 62, '#7ff6ff') + bola(50, 86, 4, '#fff'),
  cocodrilo: forma('M4 62Q12 46 30 48Q36 34 48 46Q70 38 96 70H76L72 82 64 70H40L36 82 28 70H4Z', '#3fa34d') + linea('M6 61H30', '#2b1b3d', 2) + forma('M8 62L11 68 14 62 17 68 20 62 23 68 26 62Z', '#fff') + bola(42, 46, 5, '#fff') + bola(43, 46, 2, '#2b1b3d'),
  elefante: caja(30, 62, 14, 28, '#9aa7bd') + caja(68, 62, 14, 28, '#9aa7bd') + forma('M30 40Q52 22 80 34Q96 48 88 70H34Z', '#9aa7bd') + bola(30, 44, 22, '#9aa7bd') + forma('M14 48Q4 60 8 78Q10 88 20 84L18 78Q14 78 16 68L26 58Z', '#9aa7bd') + forma('M34 28Q58 26 52 52Q46 64 34 54Z', '#c3ccdc') + bola(22, 40, 3, '#2b1b3d'),
  caramelo: forma('M30 50L6 32V68ZM70 50L94 32V68Z', '#ffd23f') + bola(50, 50, 24, '#e8404c') + linea('M36 38Q52 50 40 68M52 28Q70 46 56 72', '#fff', 5),
  semaforo: linea('M50 80V96', '#4a4a5e', 9) + caja(32, 4, 36, 80, '#4a4a5e', 10) + bola(50, 20, 10, '#e8404c') + bola(50, 44, 10, '#ffd23f') + bola(50, 68, 10, '#5ccf4a'),
  televisor: linea('M50 30L32 8M50 30L68 8') + caja(6, 28, 88, 58, '#8a5cff', 10) + caja(14, 36, 58, 42, '#7ff6ff') + bola(82, 46, 5, '#ffd23f') + bola(82, 64, 5, '#ffd23f') + linea('M22 86V94M78 86V94'),
};

const palabra = (silabas, sobra, dibujo) => ({ silabas: silabas.split('-'), sobra, dibujo });

const PALABRAS_DE = {
  pelo: [palabra('MA-NO', 'LI', FIGURAS.mano), palabra('CO-CHE', 'PA', FIGURAS.cocheRojo), palabra('PE-LO-TA', 'MI', FIGURAS.pelota),
    palabra('PA-LO-MA', 'SU', FIGURAS.paloma), palabra('CO-NE-JO', 'TA', DIBUJO.conejo)],
  falda: [palabra('MAN-ZA-NA', 'LO', FIGURAS.manzana), palabra('CA-MI-SA', 'PO', DIBUJO.camisa), palabra('TO-MA-TE', 'SI', DIBUJO.tomate),
    palabra('ZA-PA-TO', 'LU', DIBUJO.zapato), palabra('CA-RA-COL', 'MA', DIBUJO.caracol)],
  botas: [palabra('PLÁ-TA-NO', 'PA', DIBUJO.platano), palabra('TROM-PE-TA', 'TOM', DIBUJO.trompeta), palabra('ES-TRE-LLA', 'TER', DIBUJO.estrella),
    palabra('GUI-TA-RRA', 'RA', DIBUJO.guitarra), palabra('PRIN-CE-SA', 'PIR', DIBUJO.princesa)],
  micro: [palabra('CAM-PA-NA', 'MA', DIBUJO.campana), palabra('PA-RA-GUAS', 'GAS', DIBUJO.paraguas), palabra('MA-RI-PO-SA', 'LI', FIGURAS.mariposa),
    palabra('TE-LÉ-FO-NO', 'LO', DIBUJO.telefono), palabra('CA-RA-ME-LO', 'NE', DIBUJO.caramelo)],
  mascota: [palabra('CO-CO-DRI-LO', 'DIR', DIBUJO.cocodrilo), palabra('E-LE-FAN-TE', 'FA', DIBUJO.elefante), palabra('SE-MÁ-FO-RO', 'LO', DIBUJO.semaforo),
    palabra('TE-LE-VI-SOR', 'BI', DIBUJO.televisor), palabra('DI-NO-SAU-RIO', 'SUA', forma('M4 84Q30 82 34 58Q40 38 62 40L68 16Q80 4 94 14V26H80L78 56Q76 70 70 72V90H60V76H48V90H38V76Q28 88 4 84Z', '#3fa34d') + bola(80, 15, 3, '#2b1b3d'))],
};

// Extra figures for the sentences: other colours and scenes made of two figures.
Object.assign(FIGURAS, {
  gatoVerde: gato(VERDE), pezRojo: pez(ROJO), casaAzul: casa(AZUL), cocheAzul: coche(AZUL), cocheVerde: coche(VERDE),
});

const mitad = (nombre, x, y) => `<g transform="translate(${x} ${y}) scale(.5)">${FIGURAS[nombre]}</g>`;
// Each scene is registered in FIGURAS and returns its name.
const escena = (nombre, dibujo) => { FIGURAS[nombre] = dibujo; return nombre; };
const juntos = (a, b) => escena(`${a}+${b}`, mitad(a, 0, 25) + mitad(b, 50, 25));
const encima = (a, b) => escena(`${a}/${b}`, mitad(a, 25, 0) + mitad(b, 25, 50));
// The first option is always the right one.
const frase = (texto, ...opciones) => ({ texto, opciones });

const LECTURAS_DE = {
  pelo: [
    frase('EL PEZ AZUL', 'pezAzul', 'pezRojo', 'gatoAzul'),
    frase('LA CASA VERDE', 'casaVerde', 'casaRoja', 'cocheVerde'),
    frase('EL COCHE ROJO', 'cocheRojo', 'cocheAzul', 'casaRoja'),
    frase('EL GATO VERDE', 'gatoVerde', 'gatoRojo', 'casaVerde'),
    frase('EL PEZ ROJO', 'pezRojo', 'pezAzul', 'cocheRojo'),
  ],
  falda: [
    frase('EL SOL Y LA LUNA', juntos('sol', 'luna'), juntos('sol', 'flor'), juntos('pelota', 'luna')),
    frase('EL PATO Y LA FLOR', juntos('pato', 'flor'), juntos('paloma', 'flor'), juntos('pato', 'manzana')),
    frase('LA MANO Y LA PELOTA', juntos('mano', 'pelota'), juntos('mano', 'manzana'), juntos('flor', 'pelota')),
    frase('LA PALOMA Y EL SOL', juntos('paloma', 'sol'), juntos('paloma', 'luna'), juntos('pato', 'sol')),
    frase('LA MARIPOSA Y LA MANZANA', juntos('mariposa', 'manzana'), juntos('mariposa', 'pelota'), juntos('paloma', 'manzana')),
  ],
  botas: [
    frase('EL GATO AZUL Y EL PEZ ROJO', juntos('gatoAzul', 'pezRojo'), juntos('gatoRojo', 'pezAzul'), juntos('gatoAzul', 'pezAzul')),
    frase('LA CASA ROJA Y EL COCHE VERDE', juntos('casaRoja', 'cocheVerde'), juntos('casaVerde', 'cocheRojo'), juntos('casaRoja', 'cocheAzul')),
    frase('EL PEZ AZUL Y LA MARIPOSA', juntos('pezAzul', 'mariposa'), juntos('pezRojo', 'mariposa'), juntos('pezAzul', 'paloma')),
    frase('EL COCHE AZUL Y LA PELOTA', juntos('cocheAzul', 'pelota'), juntos('cocheRojo', 'pelota'), juntos('cocheAzul', 'manzana')),
    frase('EL GATO VERDE Y LA CASA AZUL', juntos('gatoVerde', 'casaAzul'), juntos('gatoAzul', 'casaVerde'), juntos('gatoVerde', 'casaRoja')),
  ],
  micro: [
    frase('LA PELOTA ESTÁ ENCIMA DE LA CASA', encima('pelota', 'casaRoja'), encima('casaRoja', 'pelota'), encima('manzana', 'casaRoja')),
    frase('EL PATO ESTÁ DEBAJO DEL SOL', encima('sol', 'pato'), encima('pato', 'sol'), encima('luna', 'pato')),
    frase('LA FLOR ESTÁ ENCIMA DEL COCHE', encima('flor', 'cocheAzul'), encima('cocheAzul', 'flor'), encima('mariposa', 'cocheAzul')),
    frase('LA MANZANA ESTÁ DEBAJO DE LA MANO', encima('mano', 'manzana'), encima('manzana', 'mano'), encima('mano', 'pelota')),
    frase('LA LUNA ESTÁ ENCIMA DE LA PALOMA', encima('luna', 'paloma'), encima('paloma', 'luna'), encima('sol', 'paloma')),
  ],
  mascota: [
    frase('EL GATO ROJO ESTÁ ENCIMA DEL COCHE AZUL', encima('gatoRojo', 'cocheAzul'), encima('gatoAzul', 'cocheRojo'), encima('cocheAzul', 'gatoRojo')),
    frase('EL PEZ AZUL ESTÁ DEBAJO DEL SOL AMARILLO', encima('sol', 'pezAzul'), encima('pezAzul', 'sol'), encima('sol', 'pezRojo')),
    frase('LA MARIPOSA ESTÁ DEBAJO DE LA CASA VERDE', encima('casaVerde', 'mariposa'), encima('mariposa', 'casaVerde'), encima('casaRoja', 'mariposa')),
    frase('LA PELOTA ESTÁ ENCIMA DEL GATO AZUL', encima('pelota', 'gatoAzul'), encima('gatoAzul', 'pelota'), encima('pelota', 'gatoVerde')),
    frase('EL COCHE VERDE ESTÁ DEBAJO DE LA PALOMA', encima('paloma', 'cocheVerde'), encima('cocheVerde', 'paloma'), encima('paloma', 'cocheRojo')),
  ],
};

// sumas: biggest result. parejas: pairs per board. luces: lights in a row each round.
const DIFICULTAD = {
  chaqueta: { sumas: 10, parejas: [3, 4, 5], luces: [2, 2, 3, 3, 4] },
  pelo: { sumas: 20, parejas: [4, 5, 6], luces: [2, 2, 3, 3, 4] },
  falda: { sumas: 30, parejas: [4, 5, 6], luces: [3, 3, 3, 4, 4] },
  botas: { sumas: 50, parejas: [5, 6, 8], luces: [3, 3, 4, 4, 5] },
  micro: { sumas: 70, parejas: [6, 8, 8], luces: [3, 4, 4, 5, 5] },
  mascota: { sumas: 99, parejas: [6, 8, 10], luces: [4, 4, 5, 5, 6] },
};
Object.entries(DIFICULTAD).forEach(([parte, nivel]) => {
  nivel.palabras = PALABRAS_DE[parte] || PALABRAS;
  nivel.lecturas = LECTURAS_DE[parte] || LECTURAS;
});
