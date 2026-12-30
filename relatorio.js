'use strict';
const { mkdirSync, writeFileSync } = require('node:fs');
const { barras } = require('./grafico');
const { comparar } = require('./modelos');
const { gerar } = require('./jornadas-exemplo');

const tabela = comparar(gerar());
console.table(tabela);
const maior = [...tabela].sort((a, b) => b.amplitude - a.amplitude)[0];
mkdirSync('imagens', { recursive: true });
writeFileSync('imagens/amplitude.svg', barras({
  titulo: `${maior.canal}: de ${Math.min(maior.primeiro, maior.ultimo)}% a ${Math.max(maior.primeiro, maior.ultimo)}% da receita, conforme a conta`,
  apoio: 'Diferença, em pontos percentuais, entre o modelo mais e o menos favorável. Dados fictícios.',
  legenda: [['vermelho', 'Não decidir verba com um modelo só'], ['cinza', 'Demais canais']],
  itens: [...tabela].sort((a, b) => b.amplitude - a.amplitude).map((c) => ({ nome: c.canal, valor: c.amplitude, rotulo: `${c.amplitude} pontos`, cor: c.amplitude >= 20 ? 'vermelho' : 'cinza' })),
}));
