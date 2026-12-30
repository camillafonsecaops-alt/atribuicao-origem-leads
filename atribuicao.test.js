'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { classificar, atualizarContato } = require('./atribuicao');
const { REPARTIR, receitaPorCanal, comparar } = require('./modelos');
const { gerar } = require('./jornadas-exemplo');

test('indicação vence qualquer outro sinal', () => {
  assert.strictEqual(classificar({ codigoIndicacao: 'IND-1', utmMedium: 'cpc' }).canal, 'Indicação');
});

test('aceita variação de maiúsculas e espaços', () => {
  assert.strictEqual(classificar({ utmMedium: ' CPC ' }).canal, 'Mídia paga');
});

test('buscador sem anúncio é orgânico', () => {
  assert.strictEqual(classificar({ referencia: 'https://www.google.com/' }).canal, 'Busca orgânica');
});

test('sem sinal vai para revisão em vez de virar palpite', () => {
  assert.deepStrictEqual(classificar({}), { canal: 'Não identificado', motivo: 'sem sinal suficiente', revisar: true });
});

test('primeiro toque não é sobrescrito e direto não apaga o último canal', () => {
  const a = atualizarContato({}, { utmMedium: 'email' });
  const b = atualizarContato(a, { criadoPor: 'formulario' });
  assert.strictEqual(b.origemPrimeiroToque, 'E-mail');
  assert.strictEqual(b.origemUltimoToque, 'E-mail');
});

test('todo modelo distribui exatamente a receita total', () => {
  const j = gerar();
  const total = j.reduce((s, x) => s + x.receita, 0);
  for (const m of Object.keys(REPARTIR)) {
    const soma = Object.values(receitaPorCanal(j, m)).reduce((a, b) => a + b, 0);
    assert.ok(Math.abs(soma - total) < 0.01, m);
  }
});

test('modelo por posição: 40% na ponta, 20% dividido no meio', () => {
  const r = receitaPorCanal([{ toques: ['A', 'B', 'C', 'D'], receita: 1000 }], 'posicao');
  assert.deepStrictEqual(Object.values(r).map(Math.round), [400, 100, 100, 400]);
});

test('direto só recebe crédito quando é o único toque', () => {
  assert.deepStrictEqual(receitaPorCanal([{ toques: ['A', 'Direto'], receita: 10 }], 'ultimo'), { A: 10 });
  assert.deepStrictEqual(receitaPorCanal([{ toques: ['Direto'], receita: 10 }], 'ultimo'), { Direto: 10 });
});

test('a comparação mostra o canal que mais depende do modelo', () => {
  const t = [...comparar(gerar())].sort((a, b) => b.amplitude - a.amplitude);
  assert.strictEqual(t[0].canal, 'Outbound');
});
