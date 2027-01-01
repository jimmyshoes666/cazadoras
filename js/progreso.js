const Progreso = (() => {
  const CLAVE = 'cazadoras-2';
  let datos = { hechas: {}, premios: [], colores: {} };
  try { datos = { ...datos, ...JSON.parse(localStorage.getItem(CLAVE)) }; } catch {}
  const guardar = () => { try { localStorage.setItem(CLAVE, JSON.stringify(datos)); } catch {} };
  return {
    tiene: id => datos.premios.includes(id),
    hechas: id => datos.hechas[id] || 0,
    // Primer premio sin conseguir; undefined si están todos.
    siguiente: () => PREMIOS.find(p => !datos.premios.includes(p.id)),
    // Devuelve true si con esta etapa se consigue el premio.
    superarEtapa(premio) {
      datos.hechas[premio.id] = (datos.hechas[premio.id] || 0) + 1;
      const conseguido = datos.hechas[premio.id] >= premio.niveles.length;
      if (conseguido) {
        datos.premios.push(premio.id);
        datos.colores[premio.id] = COLORES[PREMIOS.indexOf(premio) % COLORES.length];
      }
      guardar();
      return conseguido;
    },
    // Overwrites instead of removing the key, so that prueba-*.html shims also cover it.
    reiniciar() { datos = { hechas: {}, premios: [], colores: {} }; guardar(); },
    // Wins every prize that has levels, keeping the colours already chosen.
    desbloquear() {
      PREMIOS.forEach((p, i) => {
        if (!p.niveles) return;
        datos.hechas[p.id] = p.niveles.length;
        if (!datos.premios.includes(p.id)) datos.premios.push(p.id);
        datos.colores[p.id] ??= COLORES[i % COLORES.length];
      });
      guardar();
    },
    color: id => datos.colores[id],
    pintar(id, color) { datos.colores[id] = color; guardar(); },
  };
})();
