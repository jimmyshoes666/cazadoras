// Prize demons, one per level. They are added to the ones in batalla.js.
{
const colmillos = (fondo, y) => boca(fondo, `M-24 ${y}Q0 ${y - 8} 24 ${y}Q18 ${y + 24} 0 ${y + 24}T-24 ${y}Z`,
  `M-19 ${y - 1}L-14 ${y + 12}-9 ${y - 3}ZM19 ${y - 1}L14 ${y + 12} 9 ${y - 3}ZM-9 ${y + 23}L-4 ${y + 13} 1 ${y + 24}ZM11 ${y + 22}L7 ${y + 14} 3 ${y + 24}Z`);
const cejas = tono => `<path d="M-34-28L-7-15M34-28L7-15" stroke="${tono}" stroke-width="6" stroke-linecap="round"/>`;

// ---------- Pelo: night creatures ----------
// Medusa: snake hair
const sierpe = (d, x, y) => `<g class="aleteo"><path d="${d}" fill="none" stroke="#3fae5a" stroke-width="9" stroke-linecap="round"/>
  <ellipse cx="${x}" cy="${y}" rx="9" ry="7" fill="#6fe08a"/><circle cx="${x - 3}" cy="${y - 2}" r="1.8" fill="#300"/><circle cx="${x + 3}" cy="${y - 2}" r="1.8" fill="#300"/>
  <path d="M${x} ${y + 7}v6l-3 3M${x} ${y + 13}l3 3" stroke="#ff3b5c" stroke-width="1.5" fill="none"/></g>`;
const lado = sierpe('M26-28Q48-36 46-54Q46-68 60-66', 64, -65), bajo = sierpe('M36-2Q58 4 58-14Q58-30 70-28', 71, -26);
// Araña
const pata = d => `<path class="aleteo" d="${d}" fill="none" stroke="#7a1f5c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
const arriba = pata('M28-6L52-42 66-22 74-34') + pata('M34 8L62-10 72 10'), abajo = pata('M34 22L62 18 70 44') + pata('M26 34L46 44 46 68');
// Búho
const alaBuho = '<path class="aleteo" d="M34-6Q72 0 74 46L62 38 62 54 50 40 46 52 32 30Z" fill="#6b4423" stroke="#ffb347" stroke-width="1.5"/>';
const penacho = '<path d="M16-46L52-74 44-30Z" fill="#8a5a2e" stroke="#ffb347" stroke-width="1.5"/>';
// Fantasma
const manga = '<path class="aleteo" d="M34-4Q62-14 70 6Q78 20 68 28Q66 16 58 22Q58 8 36 20Z" fill="#cfe9ff" stroke="#6fb6ff" stroke-width="2"/>';
const cadena = '<g fill="none" stroke="#a9b4c8" stroke-width="4"><ellipse cx="46" cy="30" rx="5" ry="8"/><ellipse cx="51" cy="42" rx="8" ry="5"/><ellipse cx="55" cy="54" rx="5" ry="8"/><circle cx="57" cy="68" r="8" fill="#55607a"/></g>';
// Calabaza
const hoja = '<path class="aleteo" d="M26-40Q46-74 76-56Q66-54 66-46Q58-50 52-40Q46-44 36-32Z" fill="#3fae3a" stroke="#c6ff7a" stroke-width="1.5"/>';
const enredo = '<path class="aleteo" d="M38 20Q66 14 66 36Q66 52 52 46Q46 38 56 36M60 24Q78 16 74 4" fill="none" stroke="#3fae3a" stroke-width="6" stroke-linecap="round"/>';

Object.assign(DEMONIOS, {
  medusa: { aura: '#6fe08a', piezas: [espejo(lado), bajo, lado, espejo(bajo)],
    cuerpo: `${sierpe('M-8-40Q-22-56-10-66', -8, -70)}${sierpe('M10-40Q26-52 18-62', 17, -66)}
      <path d="M0-46C32-46 44-24 40 4Q36 36 14 56L0 66-14 56Q-36 36-40 4C-44-24-32-46 0-46Z" fill="#1f5c47" stroke="#6fe08a" stroke-width="2"/>
      ${ojos('#ffe23c', 'M-31-16Q-18-26-5-9Q-20-2-31-16Z M31-16Q18-26 5-9Q20-2 31-16Z')}<path d="M-17-19v12M17-19v12" stroke="#200" stroke-width="3.5"/>
      ${cejas('#06231a')}${colmillos('#3a0620', 16)}` },
  arana: { aura: '#ff5fb0', piezas: [espejo(arriba), abajo, arriba, espejo(abajo)],
    cuerpo: `<path d="M0-40C30-40 44-16 44 12S26 58 0 58S-44 40-44 12S-30-40 0-40Z" fill="#2b0c33" stroke="#ff5fb0" stroke-width="2"/>
      <path d="M-12-38L0-56 12-38Z" fill="#ff5fb0"/>
      <g class="ojo" fill="#ff3b5c"><circle cx="-17" cy="-8" r="10"/><circle cx="17" cy="-8" r="10"/><circle cx="-31" cy="-22" r="5"/><circle cx="31" cy="-22" r="5"/><circle cx="-8" cy="-27" r="6"/><circle cx="8" cy="-27" r="6"/></g>
      <g fill="#fff"><circle cx="-14" cy="-11" r="3"/><circle cx="20" cy="-11" r="3"/></g>${colmillos('#12031a', 16)}` },
  buho: { aura: '#ffb347', piezas: [espejo(alaBuho), penacho, alaBuho, espejo(penacho)],
    cuerpo: `<path d="M0-50Q44-50 44-4Q46 44 20 60L14 70 7 61 0 70-7 61-14 70-20 60Q-46 44-44-4Q-44-50 0-50Z" fill="#4a2c17" stroke="#ffb347" stroke-width="2"/>
      <g fill="#f3ddb5"><circle cx="-19" cy="-14" r="19"/><circle cx="19" cy="-14" r="19"/></g>
      <g class="ojo" fill="#ff9d1f"><circle cx="-18" cy="-12" r="11"/><circle cx="18" cy="-12" r="11"/></g><g fill="#1a0800"><circle cx="-16" cy="-11" r="5"/><circle cx="16" cy="-11" r="5"/></g>
      <path d="M-40-36L0-16 40-36" fill="none" stroke="#1f0e04" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>
      <path d="M-10-2H10L0 20Z" fill="#ffd21f" stroke="#a36a00" stroke-width="2"/>
      <path d="M-24 28l8 8 8-8 8 8 8-8 8 8 8-8M-16 44l8 8 8-8 8 8 8-8" fill="none" stroke="#ffb347" stroke-width="3"/>` },
  fantasma: { aura: '#8fd0ff', piezas: [espejo(manga), cadena, manga, espejo(cadena)],
    cuerpo: `<path d="M0-60C34-60 40-28 40 2L46 60 32 48 22 68 10 50 0 70-10 50-22 68-32 48-46 60-40 2C-40-28-34-60 0-60Z" fill="#e4f3ff" stroke="#6fb6ff" stroke-width="2.5"/>
      <g fill="#101a3d"><ellipse cx="-17" cy="-18" rx="13" ry="16"/><ellipse cx="17" cy="-18" rx="13" ry="16"/></g>
      <g class="ojo" fill="#34e0ff"><circle cx="-16" cy="-14" r="6"/><circle cx="16" cy="-14" r="6"/></g>${cejas('#24407a')}
      <ellipse cx="0" cy="24" rx="17" ry="21" fill="#101a3d"/><path d="M-13 12L-7 22-2 7ZM13 12L7 22 2 7Z" fill="#fff"/>` },
  calabaza: { aura: '#ff9d1f', piezas: [espejo(hoja), enredo, hoja, espejo(enredo)],
    cuerpo: `<path d="M-7-38Q-10-60 8-70L16-62Q4-56 8-38Z" fill="#4d7a1f"/>
      <path d="M0-40Q22-50 38-34Q60-14 52 22Q46 58 18 56Q0 64-18 56Q-46 58-52 22Q-60-14-38-34Q-22-50 0-40Z" fill="#d4620a" stroke="#ffc04d" stroke-width="2"/>
      <path d="M-26-40Q-44 8-24 55M26-40Q44 8 24 55" fill="none" stroke="#8f3c00" stroke-width="3"/>
      ${ojos('#fff35c', 'M-34-18L-6-8-20 6Z M34-18L6-8 20 6Z')}<path d="M-5 8L0 0 5 8Z" fill="#fff35c"/>${cejas('#3d1700')}
      <path d="M-34 18L-22 24-14 16-6 26 0 18 6 26 14 16 22 24 34 18Q26 46 0 46T-34 18Z" fill="#fff35c"/>` },
});

// ---------- Falda: the sea ----------
// Tiburón
const aletaT = '<path class="aleteo" d="M34 0Q62 2 76 34Q54 24 34 28Z" fill="#3f6d8f" stroke="#7fe3ff" stroke-width="2"/>';
const colaT = '<path class="aleteo" d="M30-26Q54-42 74-70Q68-44 76-22Q56-30 38-8Z" fill="#3f6d8f" stroke="#7fe3ff" stroke-width="2"/>';
// Cangrejo
const pinza = '<g class="aleteo"><path d="M34 2Q52-4 54-26" fill="none" stroke="#c22a1c" stroke-width="10" stroke-linecap="round"/><path d="M54-22C34-36 38-66 60-74L56-50 66-44 72-70C86-52 78-26 54-22Z" fill="#e8412e" stroke="#ffb08a" stroke-width="2"/></g>';
const patas = '<g class="aleteo" fill="none" stroke="#c22a1c" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"><path d="M38 22L62 24 72 44"/><path d="M34 36L52 44 56 66"/></g>';
// Pez linterna
const aletaL = '<path class="aleteo" d="M34-2L74-18 66 2 78 12 66 20 72 36 34 24Z" fill="#6a2fb0" stroke="#7dffd4" stroke-width="1.5"/>';
const barba = '<path class="aleteo" d="M22 36Q46 44 42 62Q40 72 52 74" fill="none" stroke="#7dffd4" stroke-width="4" stroke-linecap="round"/>';
// Pez globo
const puas = '<path d="M16-40L34-68 34-34 60-50 46-20Z" fill="#ffe9a8" stroke="#a36a00" stroke-width="2"/>';
const aletaG = '<path class="aleteo" d="M40 6Q72-6 74 18Q66 14 66 24Q58 20 54 30L40 24Z" fill="#ff9d5c" stroke="#fff0c0" stroke-width="2"/>';
// Caballito de mar
const crin = '<path class="aleteo" d="M26-32L62-46 50-28 70-22 50-10 66 4 34 8Z" fill="#ff7ac8" stroke="#ffd0ec" stroke-width="2"/>';
const rizo = '<path class="aleteo" d="M22 34Q62 30 62 54Q60 72 44 68Q34 62 42 54Q50 50 50 58" fill="none" stroke="#1fa7a0" stroke-width="9" stroke-linecap="round"/>';

Object.assign(DEMONIOS, {
  tiburon: { aura: '#7fe3ff', piezas: [espejo(aletaT), colaT, aletaT, espejo(colaT)],
    cuerpo: `<path d="M-10-44L6-76Q14-58 22-42Z" fill="#3f6d8f" stroke="#7fe3ff" stroke-width="2"/>
      <path d="M0-50C34-50 46-18 44 10Q40 52 0 66Q-40 52-44 10C-46-18-34-50 0-50Z" fill="#4f84a8" stroke="#7fe3ff" stroke-width="2"/>
      <path d="M-34 14Q0-2 34 14Q30 50 0 58Q-30 50-34 14Z" fill="#e8f6ff"/>
      ${ojos('#fff', 'M-33-24L-8-12-27-5Z M33-24L8-12 27-5Z')}<g fill="#061824"><circle cx="-23" cy="-13" r="4"/><circle cx="23" cy="-13" r="4"/></g>${cejas('#0c2638')}
      ${boca('#4a0a1c', 'M-30 14Q0 4 30 14Q22 44 0 44T-30 14Z', 'M-28 14L-23 25-18 11-12 23-6 9 0 21 6 9 12 23 18 11 23 25 28 14ZM-19 34L-13 27-7 42-1 32 5 43 11 30 19 34 12 42 0 45-12 42Z')}` },
  cangrejo: { aura: '#ff6a4a', piezas: [espejo(pinza), patas, pinza, espejo(patas)],
    cuerpo: `<path d="M-14-16L-20-44M14-16L20-44" stroke="#e8412e" stroke-width="7"/>
      <g fill="#fff"><circle cx="-21" cy="-47" r="13"/><circle cx="21" cy="-47" r="13"/></g><g class="ojo" fill="#1a0500"><circle cx="-19" cy="-45" r="6"/><circle cx="19" cy="-45" r="6"/></g>
      <path d="M-36-64L-8-54M36-64L8-54" stroke="#5a0d04" stroke-width="6" stroke-linecap="round"/>
      <path d="M-50 12Q-46-24 0-24T50 12Q46 52 0 54Q-46 52-50 12Z" fill="#e8412e" stroke="#ffb08a" stroke-width="2"/>
      <g fill="#ff8a6a"><circle cx="-32" cy="0" r="5"/><circle cx="32" cy="0" r="5"/><circle cx="-20" cy="-12" r="3"/><circle cx="20" cy="-12" r="3"/></g>
      ${colmillos('#3a0600', 14)}` },
  linterna: { aura: '#7dffd4', piezas: [espejo(aletaL), barba, aletaL, espejo(barba)],
    cuerpo: `<path d="M0-40Q-4-76 26-68" fill="none" stroke="#7dffd4" stroke-width="3"/><circle class="ojo" cx="29" cy="-64" r="9" fill="#fff9a8"/>
      <path d="M0-42C32-42 48-18 46 8S28 58 0 58S-44 34-46 8S-32-42 0-42Z" fill="#1c1350" stroke="#7dffd4" stroke-width="2"/>
      <g fill="#eafff8"><circle cx="-19" cy="-16" r="13"/><circle cx="19" cy="-16" r="13"/></g><g class="ojo" fill="#19c99a"><circle cx="-18" cy="-14" r="6"/><circle cx="18" cy="-14" r="6"/></g>${cejas('#05031a')}
      ${boca('#02010c', 'M-40 10Q0 2 40 10Q32 50 0 50T-40 10Z', 'M-36 10L-31 32-26 9-19 26-13 7-6 22 0 6 6 22 13 7 19 26 26 9 31 32 36 10ZM-24 40L-20 22-14 44-7 28 0 48 7 28 14 44 20 22 24 40 12 49-12 49Z')}` },
  globo: { aura: '#ffd45c', piezas: [espejo(aletaG), puas, aletaG, espejo(puas)],
    cuerpo: `<path d="M-8-46L0-70 8-46M-42-22L-64-30-46-6M42-22L64-30 46-6M-44 30L-64 44-34 42M44 30L64 44 34 42M-8 54L0 74 8 54" fill="#ffe9a8" stroke="#a36a00" stroke-width="2"/>
      <circle cx="0" cy="4" r="50" fill="#e8a21f" stroke="#fff0c0" stroke-width="2"/>
      <path d="M-42 30Q0 10 42 30Q28 54 0 54T-42 30Z" fill="#ffeebc"/>
      <g fill="#a86a08"><circle cx="-30" cy="-26" r="4"/><circle cx="30" cy="-26" r="4"/><circle cx="0" cy="-34" r="5"/><circle cx="-38" cy="6" r="3"/><circle cx="38" cy="6" r="3"/></g>
      <g fill="#fff"><circle cx="-19" cy="-9" r="12"/><circle cx="19" cy="-9" r="12"/></g><g class="ojo" fill="#3a1a00"><circle cx="-17" cy="-7" r="6"/><circle cx="17" cy="-7" r="6"/></g>${cejas('#4a2600')}
      ${colmillos('#4a1200', 16)}` },
  caballito: { aura: '#46e6d8', piezas: [crin, rizo, espejo(crin), espejo(rizo)],
    cuerpo: `<path d="M-10-46L-16-72-2-56 6-76 12-54 26-66 22-40Z" fill="#ff7ac8" stroke="#ffd0ec" stroke-width="2"/>
      <path d="M0-50C30-50 42-28 38-4Q34 14 20 20Q40 44 18 58Q0 68-18 58Q-40 44-20 20Q-34 14-38-4C-42-28-30-50 0-50Z" fill="#1fa7a0" stroke="#b8fff7" stroke-width="2"/>
      <path d="M-18 30Q0 38 18 30M-19 41Q0 49 19 41M-14 52Q0 58 14 52" fill="none" stroke="#b8fff7" stroke-width="3"/>
      ${ojos('#fff35c', 'M-32-26Q-18-36-6-18Q-22-12-32-26Z M32-26Q18-36 6-18Q22-12 32-26Z')}<g fill="#200"><circle cx="-18" cy="-22" r="4"/><circle cx="18" cy="-22" r="4"/></g>${cejas('#053b38')}
      <path d="M-11-8L-14 14Q0 24 14 14L11-8Z" fill="#46d6cc" stroke="#b8fff7" stroke-width="2"/><ellipse cx="0" cy="15" rx="12" ry="7" fill="#3a0620"/><path d="M-9 11L-5 19-2 9ZM9 11L5 19 2 9Z" fill="#fff"/>` },
});
}

{
// ---------- Botas: rock and forest ----------
// Gólem
const puno = '<g class="aleteo"><path d="M34 4L52-2 58 20 40 24Z" fill="#6d6473"/><path d="M50 12L72 8 80 28 74 48 54 50 46 32Z" fill="#8b8094" stroke="#d9ccff" stroke-width="2"/></g>';
const roca = '<path d="M20-40L34-66 52-60 56-40 40-30Z" fill="#8b8094" stroke="#d9ccff" stroke-width="2"/>';
// Árbol
const rama = '<path class="aleteo" d="M34 6Q58 2 60-20L74-32M58-6L78 0M60-20L54-38" fill="none" stroke="#6b4423" stroke-width="8" stroke-linecap="round"/>';
const copa = '<g fill="#3f9e3a" stroke="#b7f05a" stroke-width="1.5"><circle cx="30" cy="-46" r="18"/><circle cx="46" cy="-32" r="12"/></g>';
// Seta
const brote = '<g class="aleteo"><path d="M52 58V36" stroke="#f3e3c8" stroke-width="10" stroke-linecap="round"/><path d="M36 38Q38 14 54 14T72 38Z" fill="#b5379a" stroke="#ff9de8" stroke-width="2"/><circle cx="50" cy="26" r="4" fill="#fff"/><circle cx="62" cy="32" r="3" fill="#fff"/></g>';
const espora = '<g class="aleteo" fill="#ff9de8"><circle cx="62" cy="-48" r="7"/><circle cx="74" cy="-28" r="4"/><circle cx="48" cy="-62" r="4"/></g>';
// Jabalí
const oreja = '<path d="M22-36L58-62 46-16Z" fill="#7a4636" stroke="#ffb08a" stroke-width="2"/>';
const colmillo = '<path d="M24 30Q56 34 58 0Q70 40 30 48Z" fill="#fff4d6" stroke="#a38a5a" stroke-width="1.5"/>';
// Cactus
const brazoC = '<path class="aleteo" d="M30 18H56V-22" fill="none" stroke="#2f8f4e" stroke-width="18" stroke-linecap="round" stroke-linejoin="round"/>';
const flor = '<g fill="#ff5fa2"><circle cx="24" cy="-58" r="7"/><circle cx="34" cy="-50" r="7"/><circle cx="30" cy="-40" r="7"/><circle cx="18" cy="-46" r="7"/><circle cx="26" cy="-49" r="5" fill="#ffd23f"/></g>';

// ---------- Micrófono: noise and storm ----------
// Tormenta
const rayoN = '<path class="aleteo" d="M34 20L62 18 52 38 66 38 40 72 46 46 32 46Z" fill="#ffe23c" stroke="#fff" stroke-width="1.5"/>';
const nubecita = '<path d="M26-34Q30-58 50-48Q72-52 68-30Q80-14 56-12L30-14Z" fill="#7d86b8" stroke="#dfe4ff" stroke-width="2"/>';
// Altavoz
const ondaS = '<g class="aleteo" fill="none" stroke="#ff4fd8" stroke-width="5" stroke-linecap="round"><path d="M52-18Q64 2 52 22"/><path d="M64-30Q84 2 64 34"/></g>';
const antena = '<path d="M24-48L50-70" stroke="#c8c8e0" stroke-width="5" stroke-linecap="round"/><circle cx="53" cy="-72" r="7" fill="#ff4fd8"/>';
// Tambor
const baqueta = '<g class="aleteo"><path d="M34 14L66-30" stroke="#e8c890" stroke-width="7" stroke-linecap="round"/><circle cx="68" cy="-34" r="9" fill="#fff0c8" stroke="#a36a00" stroke-width="2"/></g>';
const platillo = '<ellipse cx="46" cy="-50" rx="26" ry="8" fill="#ffd23f" stroke="#fff3b0" stroke-width="2" transform="rotate(20 46 -50)"/>';
// Tornado
const viento = '<g class="aleteo" fill="none" stroke="#a8fff0" stroke-width="5" stroke-linecap="round"><path d="M40-8Q74-12 70 6Q66 16 56 8"/><path d="M30 24Q66 22 62 40"/></g>';
const hojas = '<g fill="#5ccf4a"><path d="M48-52Q68-66 72-46Q56-38 48-52Z"/><path d="M58-24Q78-34 78-16Q64-10 58-24Z"/></g>';
// Campana
const badajo = '<g class="aleteo" fill="none" stroke="#fff3b0" stroke-width="4" stroke-linecap="round"><path d="M56 18L74 22M54 34L68 46M58 0L76-6"/></g>';
const lazo = '<path d="M8-52Q40-80 52-58Q48-40 8-48Z" fill="#e8353f" stroke="#ffb3b3" stroke-width="2"/>';

// ---------- Mascota: dragons and beasts ----------
// Dragón
const alaD = '<path class="aleteo" d="M30-4L76-52 78-18 66-22 70 4 54-2 54 20 34 16Z" fill="#a1123c" stroke="#ffd23f" stroke-width="2"/>';
const astaD = '<path d="M18-42Q30-74 56-76Q40-62 40-32Z" fill="#ffd23f" stroke="#a36a00" stroke-width="1.5"/>';
// Lobo
const orejaL = '<path d="M16-38L48-76 48-18Z" fill="#5a6488" stroke="#cfd8ff" stroke-width="2"/><path d="M27-40L43-62 42-30Z" fill="#2a2f4a"/>';
const melenaL = '<path class="aleteo" d="M36-10L70-14 52 2 74 14 52 20 66 38 34 34Z" fill="#5a6488" stroke="#cfd8ff" stroke-width="2"/>';
// Cobra
const capucha = '<path class="aleteo" d="M20-36Q74-40 68 6Q60 34 24 40Z" fill="#7a8f12" stroke="#e8ff5a" stroke-width="2"/><circle cx="50" cy="-6" r="8" fill="#e8ff5a"/>';
const colaC = '<path class="aleteo" d="M18 52Q66 72 68 46Q68 34 58 38" fill="none" stroke="#7a8f12" stroke-width="10" stroke-linecap="round"/>';
// Toro
const astaT = '<path d="M30-30Q70-26 66-72Q84-20 36-10Z" fill="#f3ead2" stroke="#8a7a4a" stroke-width="2"/>';
const orejaT = '<path class="aleteo" d="M38 0Q66-8 72 12Q54 22 38 14Z" fill="#6b1f2a" stroke="#ff8a8a" stroke-width="2"/>';
// León
const mechon = '<path class="aleteo" d="M34-46L58-54 56-32 78-24 62-6 80 14 58 20 66 46 40 38Z" fill="#c2560a" stroke="#ffd23f" stroke-width="2"/>';
const orejaE = '<circle cx="34" cy="-46" r="14" fill="#f0a82a" stroke="#ffe08a" stroke-width="2"/><circle cx="34" cy="-46" r="6" fill="#7a3a00"/>';

const par = (a, b) => [espejo(a), b, a, espejo(b)];
const ceno = tono => `<path d="M-34-30L-7-17M34-30L7-17" stroke="${tono}" stroke-width="6" stroke-linecap="round"/>`;
const mirada = (color, pupila) => `${ojos(color, 'M-31-24L-6-12Q-19 0-29-10Z M31-24L6-12Q19 0 29-10Z')}
  <path d="M-18-17v8M18-17v8" stroke="${pupila}" stroke-width="3.5"/>`;
const fauces = (fondo, y) => boca(fondo, `M-26 ${y}Q0 ${y - 8} 26 ${y}Q20 ${y + 26} 0 ${y + 26}T-26 ${y}Z`,
  `M-21 ${y - 1}L-15 ${y + 13}-10 ${y - 3}ZM21 ${y - 1}L15 ${y + 13} 10 ${y - 3}ZM-10 ${y + 25}L-5 ${y + 14} 0 ${y + 26}ZM12 ${y + 24}L7 ${y + 15} 3 ${y + 26}Z`);
const masa = (d, fondo, borde) => `<path d="${d}" fill="${fondo}" stroke="${borde}" stroke-width="2.5"/>`;

Object.assign(DEMONIOS, {
  golem: { aura: '#d9ccff', piezas: par(puno, roca),
    cuerpo: `${masa('M-24-52L20-56 44-34 48 8 38 52 12 64-14 58-40 50-48 6-44-32Z', '#5d5566', '#d9ccff')}
      <path d="M-24-52L-14-34-44-32M20-56L24-40M48 8L34 12M-48 6L-34 14M12 64L8 50" fill="none" stroke="#3a3444" stroke-width="3"/>
      ${ojos('#5cffe0', 'M-31-22H-8L-11-10H-27Z M31-22H8L11-10H27Z')}${ceno('#241f2c')}${fauces('#1c1724', 14)}` },
  arbol: { aura: '#b7f05a', piezas: par(rama, copa),
    cuerpo: `<g fill="#3f9e3a" stroke="#b7f05a" stroke-width="2"><circle cx="-18" cy="-46" r="18"/><circle cx="18" cy="-46" r="18"/><circle cx="0" cy="-56" r="20"/></g>
      ${masa('M-30-40H30Q34 10 40 44L52 66 24 58 12 70 0 58-12 70-24 58-52 66-40 44Q-34 10-30-40Z', '#6b4423', '#c99a5a')}
      <path d="M-22-36Q-26 0-30 36M22-36Q26 0 30 36" fill="none" stroke="#4a2c14" stroke-width="3"/>
      ${mirada('#eaff7a', '#1a2400')}${ceno('#2a1606')}${fauces('#1c0d02', 12)}` },
  seta: { aura: '#ff9de8', piezas: par(brote, espora),
    cuerpo: `${masa('M-28-8H28Q40 30 36 56Q18 70 0 66Q-18 70-36 56Q-40 30-28-8Z', '#f3e3c8', '#a8865a')}
      ${masa('M-58-4Q-56-62 0-64T58-4Q30-16 0-14T-58-4Z', '#b5379a', '#ff9de8')}
      <g fill="#fff"><circle cx="-30" cy="-34" r="8"/><circle cx="6" cy="-48" r="7"/><circle cx="34" cy="-28" r="9"/><circle cx="-6" cy="-24" r="4"/></g>
      <g class="ojo" fill="#7a1fd0"><ellipse cx="-14" cy="6" rx="8" ry="10"/><ellipse cx="14" cy="6" rx="8" ry="10"/></g>
      <path d="M-28-8L-6 2M28-8L6 2" stroke="#4a2c14" stroke-width="5" stroke-linecap="round"/>${fauces('#3a0a2a', 26)}` },
  jabali: { aura: '#ffb08a', piezas: par(colmillo, oreja),
    cuerpo: `<path d="M-14-46L-8-70 0-50 8-70 14-46Z" fill="#3d2018"/>
      ${masa('M0-52C36-52 50-26 48 6Q44 50 0 62Q-44 50-48 6C-50-26-36-52 0-52Z', '#8a4f3c', '#ffb08a')}
      ${mirada('#ffd23f', '#200')}${ceno('#2a0f06')}
      <ellipse cx="0" cy="10" rx="22" ry="16" fill="#d98a78" stroke="#5a2c20" stroke-width="2"/><g fill="#3a1208"><ellipse cx="-8" cy="10" rx="4" ry="7"/><ellipse cx="8" cy="10" rx="4" ry="7"/></g>
      ${fauces('#2a0602', 32)}` },
  cactus: { aura: '#6fe08a', piezas: par(brazoC, flor),
    cuerpo: `${masa('M-34-20Q-34-60 0-60T34-20V54Q34 66 22 66H-22Q-34 66-34 54Z', '#2f8f4e', '#a8ffc0')}
      <path d="M-18-54V60M18-54V60" stroke="#1d6636" stroke-width="3"/>
      <path d="M-34-6l-9-4M-34 20l-9 2M-34 44l-9 4M34-6l9-4M34 20l9 2M34 44l9 4M-8-60l-2-9M10-60l3-9" stroke="#fff4c8" stroke-width="3" stroke-linecap="round"/>
      ${mirada('#fff35c', '#200')}${ceno('#06230f')}${fauces('#062010', 12)}` },

  tormenta: { aura: '#dfe4ff', piezas: par(rayoN, nubecita),
    cuerpo: `${masa('M-40 30Q-68 22-52 0Q-64-30-34-34Q-30-68 2-56Q30-70 40-38Q68-32 52-4Q68 22 40 32Q24 46 0 38Q-24 46-40 30Z', '#4d5590', '#dfe4ff')}
      <path d="M-26 46l-6 16M0 50l-6 18M26 46l-6 16" stroke="#7fd8ff" stroke-width="5" stroke-linecap="round"/>
      ${mirada('#ffe23c', '#200')}${ceno('#141838')}${fauces('#141838', 6)}` },
  altavoz: { aura: '#ff4fd8', piezas: par(ondaS, antena),
    cuerpo: `${masa('M-38-52H38Q46-52 46-44V56Q46 64 38 64H-38Q-46 64-46 56V-44Q-46-52-38-52Z', '#26264a', '#ff4fd8')}
      <g fill="#0e0e22" stroke="#7ff6ff" stroke-width="3"><circle cx="-19" cy="-20" r="16"/><circle cx="19" cy="-20" r="16"/><circle cx="0" cy="30" r="29"/></g>
      <g class="ojo" fill="#ff4fd8"><circle cx="-18" cy="-18" r="7"/><circle cx="18" cy="-18" r="7"/></g>${ceno('#ffffff')}${fauces('#5a0a48', 18)}` },
  tambor: { aura: '#ff6a4a', piezas: par(baqueta, platillo),
    cuerpo: `${masa('M-44-34V42Q-44 62 0 62T44 42V-34Z', '#c4202c', '#ffb3a0')}
      <path d="M-44-22L-26 50-8-16 10 56 28-16 44 44" fill="none" stroke="#ffd23f" stroke-width="3"/>
      <ellipse cx="0" cy="-34" rx="44" ry="16" fill="#f7ecd0" stroke="#a36a00" stroke-width="4"/>
      <g fill="#fff"><circle cx="-18" cy="-8" r="12"/><circle cx="18" cy="-8" r="12"/></g><g class="ojo" fill="#2a0400"><circle cx="-16" cy="-6" r="6"/><circle cx="16" cy="-6" r="6"/></g>
      <path d="M-34-22L-6-11M34-22L6-11" stroke="#2a0400" stroke-width="6" stroke-linecap="round"/>${fauces('#2a0400', 18)}` },
  tornado: { aura: '#a8fff0', piezas: par(viento, hojas),
    cuerpo: `${masa('M-52-46Q0-68 52-46Q54-32 36-26Q46-8 28 2Q36 20 18 28Q26 46 8 52Q14 66-8 70Q2 58-16 52Q-30 44-20 30Q-38 22-28 4Q-48-6-36-24Q-56-30-52-46Z', '#1f7d86', '#a8fff0')}
      <path d="M-42-40Q0-54 42-40M-26 28Q0 36 18 28M-14 50Q0 54 8 50" fill="none" stroke="#a8fff0" stroke-width="3"/>
      ${mirada('#fff35c', '#200')}${ceno('#052a2e')}${fauces('#052a2e', 2)}` },
  campana: { aura: '#ffd23f', piezas: par(badajo, lazo),
    cuerpo: `<circle cx="0" cy="-56" r="10" fill="none" stroke="#fff3b0" stroke-width="5"/>
      <circle cx="0" cy="58" r="12" fill="#a36a00" stroke="#fff3b0" stroke-width="2"/>
      ${masa('M0-52C30-52 36-24 38 8Q40 34 56 46V56H-56V46Q-40 34-38 8C-36-24-30-52 0-52Z', '#d99a12', '#fff3b0')}
      <path d="M-46 44H46" stroke="#8a5a00" stroke-width="4"/>${mirada('#ffffff', '#3a1a00')}${ceno('#4a2a00')}${fauces('#3a1a00', 10)}` },

  dragon: { aura: '#ff4f6e', piezas: par(alaD, astaD),
    cuerpo: `<path d="M-10-46L0-72 10-46Z" fill="#ffd23f"/>
      ${masa('M0-52C32-52 44-30 40-6Q54 10 36 24Q36 60 0 66Q-36 60-36 24Q-54 10-40-6C-44-30-32-52 0-52Z', '#d12a4a', '#ffb3c0')}
      ${mirada('#fff35c', '#200')}${ceno('#3a0410')}
      <path d="M-28 10Q0-6 28 10Q26 24 0 24T-28 10Z" fill="#e8566e"/><g fill="#3a0410"><ellipse cx="-9" cy="9" rx="3" ry="5"/><ellipse cx="9" cy="9" rx="3" ry="5"/></g>${fauces('#3a0410', 30)}` },
  lobo: { aura: '#cfd8ff', piezas: par(melenaL, orejaL),
    cuerpo: `${masa('M0-50C28-50 44-30 44-4L54 12 38 16 44 34 24 34Q20 62 0 66Q-20 62-24 34L-44 34-38 16-54 12-44-4C-44-30-28-50 0-50Z', '#6f7aa3', '#cfd8ff')}
      <path d="M-26 4Q0-14 26 4L18 50Q0 62-18 50Z" fill="#e8ecff"/>
      ${mirada('#ffb01f', '#200')}${ceno('#141a33')}<path d="M-11 2H11L0 14Z" fill="#141a33"/>${fauces('#3a0620', 22)}` },
  cobra: { aura: '#e8ff5a', piezas: par(capucha, colaC),
    cuerpo: `${masa('M0-56C30-56 40-36 36-10Q30 14 20 22Q34 46 20 60Q0 70-20 60Q-34 46-20 22Q-30 14-36-10C-40-36-30-56 0-56Z', '#5f7a0e', '#e8ff5a')}
      <path d="M-16 36Q0 42 16 36M-18 47Q0 55 18 47M-14 58Q0 63 14 58" fill="none" stroke="#e8ff5a" stroke-width="3"/>
      ${mirada('#ff3b2e', '#fff')}${ceno('#1c2600')}${fauces('#2a0a14', 0)}
      <path d="M0 22V34L-7 42M0 34L7 42" fill="none" stroke="#ff3b5c" stroke-width="3" stroke-linecap="round"/>` },
  toro: { aura: '#ff8a8a', piezas: par(astaT, orejaT),
    cuerpo: `${masa('M-34-46Q0-58 34-46Q48-20 40 12Q48 40 30 58Q0 72-30 58Q-48 40-40 12Q-48-20-34-46Z', '#7d2632', '#ff8a8a')}
      ${mirada('#fff35c', '#200')}${ceno('#230408')}
      <ellipse cx="0" cy="18" rx="30" ry="18" fill="#c98a80"/><g fill="#3a0a0e"><ellipse cx="-12" cy="14" rx="5" ry="7"/><ellipse cx="12" cy="14" rx="5" ry="7"/></g>
      <circle cx="0" cy="26" r="10" fill="none" stroke="#ffd23f" stroke-width="4"/>${fauces('#2a0408', 38)}` },
  leon: { aura: '#ffd23f', piezas: par(mechon, orejaE),
    cuerpo: `${masa('M0-62L14-52 32-54 36-38 52-28 46-12 58 4 46 16 52 36 34 40 28 60 12 56 0 70-12 56-28 60-34 40-52 36-46 16-58 4-46-12-52-28-36-38-32-54-14-52Z', '#c2560a', '#ffd23f')}
      <circle cx="0" cy="2" r="36" fill="#f0a82a"/>${mirada('#ffffff', '#200')}${ceno('#4a1c00')}
      <path d="M-9 0H9L0 11Z" fill="#4a1c00"/>${fauces('#3a0a00', 17)}` },
});
}
