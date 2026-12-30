'use strict';
// Reparte a receita entre os canais de cada jornada. Todo modelo devolve exatamente a receita total.
const REPARTIR = {
  primeiro: (n) => Array.from({ length: n }, (_, i) => (i === 0 ? 1 : 0)),
  ultimo: (n) => Array.from({ length: n }, (_, i) => (i === n - 1 ? 1 : 0)),
  linear: (n) => Array(n).fill(1 / n),
  // 40% para quem descobriu, 40% para quem fechou e 20% para o meio.
  posicao: (n) => (n === 1 ? [1] : n === 2 ? [0.5, 0.5] : Array.from({ length: n }, (_, i) => (i === 0 || i === n - 1 ? 0.4 : 0.2 / (n - 2)))),
};

function receitaPorCanal(jornadas, modelo) {
  const canais = {};
  for (const j of jornadas) {
    // "Direto" no meio do caminho não gerou interesse. Só conta quando é o único toque.
    const uteis = j.toques.filter((t) => t !== 'Direto');
    const toques = uteis.length ? uteis : ['Direto'];
    REPARTIR[modelo](toques.length).forEach((peso, i) => { canais[toques[i]] = (canais[toques[i]] || 0) + peso * j.receita; });
  }
  return canais;
}

// Compara os modelos. A amplitude mostra o canal cujo valor depende de como se conta, não do que ele fez.
function comparar(jornadas) {
  const total = jornadas.reduce((s, j) => s + j.receita, 0);
  const porModelo = Object.fromEntries(Object.keys(REPARTIR).map((m) => [m, receitaPorCanal(jornadas, m)]));
  const canais = [...new Set(jornadas.flatMap((j) => j.toques))].filter((c) => Object.values(porModelo).some((m) => m[c]));
  return canais.map((canal) => {
    const partes = Object.fromEntries(Object.entries(porModelo).map(([m, r]) => [m, Math.round(((r[canal] || 0) / total) * 100)]));
    const valores = Object.values(partes);
    return { canal, ...partes, amplitude: Math.max(...valores) - Math.min(...valores) };
  }).sort((a, b) => b.posicao - a.posicao);
}

module.exports = { REPARTIR, receitaPorCanal, comparar };
