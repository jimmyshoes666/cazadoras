// Cada prueba: su frase, su demonio, el límite para perder (4 si no se dice) y cómo se juega.
const PRUEBAS = {
  palabras: { consigna: 'FORMA LA PALABRA', demonio: 'sombra',
    jugar: (zona, p) => jugarPalabras(zona, p.avanzar, p.ganar, p.fallar) },
  sumas: { consigna: '¿CUÁNTO SUMAN?', demonio: 'ciclope',
    jugar: (zona, p) => jugarSumas(zona, p.avanzar, p.ganar, 5, 10, p.fallar) },
  parejas: { consigna: 'BUSCA LAS PAREJAS', demonio: 'pulpo', limite: 8, jugar: jugarTableros },
  leer: { consigna: 'LEE Y TOCA', demonio: 'fuego',
    jugar: (zona, p) => jugarLeer(zona, p.avanzar, p.ganar, p.fallar) },
  luces: { consigna: 'REPITE LAS LUCES', demonio: 'hielo',
    jugar: (zona, p) => jugarLuces(zona, p.avanzar, p.ganar, p.fallar) },
};

// Tres tableros de parejas seguidos; el demonio y el marcador siguen de uno a otro.
function jugarTableros(zona, p) {
  const TABLEROS = [3, 4, 5], TOTAL = 12;
  const jugar = (n, encontradas) => {
    const tablero = document.createElement('div');
    tablero.className = 'tablero';
    zona.replaceChildren(tablero);
    const parejas = TABLEROS[n];
    jugarParejas(tablero, parejas,
      () => n + 1 < TABLEROS.length ? jugar(n + 1, encontradas + parejas) : p.ganar(),
      hechas => p.avanzar(encontradas + hechas, TOTAL),
      () => { sonar(180); p.fallar(); });
  };
  jugar(0, 0);
}
