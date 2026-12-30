'use strict';
// 60 vendas fictícias. Conteúdo costuma abrir a conversa e outbound costuma fechar, de propósito, para mostrar o efeito do modelo.
function gerar(semente = 5) {
  let s = semente;
  const r = () => { s = (s * 1664525 + 1013904223) % 4294967296; return s / 4294967296; };
  const um = (l) => l[Math.floor(r() * l.length)];
  return Array.from({ length: 60 }, () => {
    const toques = [um(['Busca orgânica', 'Busca orgânica', 'Social orgânico', 'Mídia paga', 'Indicação'])];
    while (r() < 0.55 && toques.length < 5) toques.push(um(['E-mail', 'Mídia paga', 'Social orgânico', 'Direto']));
    if (r() < 0.6) toques.push('Outbound');
    return { toques, receita: 3000 + Math.round(r() * 170) * 100 };
  });
}
module.exports = { gerar };
