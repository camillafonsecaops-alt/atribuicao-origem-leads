'use strict';
const test = require('node:test');
const assert = require('node:assert');
const { classificar, atualizarContato } = require('./atribuicao');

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
