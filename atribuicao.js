'use strict';

// Classifica a origem de um lead por regras ordenadas. A primeira regra que casa vence.
const REGRAS = [
  { canal: 'Indicação', motivo: 'código de indicação', quando: (l) => !!l.codigoIndicacao },
  { canal: 'Mídia paga', motivo: 'utm_medium de anúncio', quando: (l) => /^(cpc|ppc|paid|display)$/.test(l.utmMedium) },
  { canal: 'Mídia paga', motivo: 'identificador de clique em anúncio', quando: (l) => !!l.idCliqueAnuncio },
  { canal: 'E-mail', motivo: 'utm_medium de e-mail', quando: (l) => /^(email|newsletter)$/.test(l.utmMedium) },
  { canal: 'Social orgânico', motivo: 'rede social sem anúncio', quando: (l) => l.utmMedium === 'social' || /(linkedin|instagram|facebook)\./.test(l.referencia) },
  { canal: 'Busca orgânica', motivo: 'veio de buscador', quando: (l) => /(google|bing|duckduckgo)\./.test(l.referencia) },
  { canal: 'Outbound', motivo: 'criado por prospecção', quando: (l) => l.criadoPor === 'prospeccao' },
  { canal: 'Referência', motivo: 'link em outro site', quando: (l) => !!l.referencia },
  { canal: 'Direto', motivo: 'sessão sem origem', quando: (l) => l.criadoPor === 'formulario' },
];

const texto = (v) => String(v || '').trim().toLowerCase();

function normalizar(lead) {
  return { ...lead, utmMedium: texto(lead.utmMedium), referencia: texto(lead.referencia), criadoPor: texto(lead.criadoPor) };
}

function classificar(lead) {
  const l = normalizar(lead);
  const regra = REGRAS.find((r) => r.quando(l));
  if (!regra) return { canal: 'Não identificado', motivo: 'sem sinal suficiente', revisar: true };
  return { canal: regra.canal, motivo: regra.motivo, revisar: false };
}

// Primeiro toque é preservado; último toque é sempre atualizado.
function atualizarContato(contato, lead) {
  const r = classificar(lead);
  const util = !r.revisar && r.canal !== 'Direto';
  return {
    ...contato,
    origemPrimeiroToque: contato.origemPrimeiroToque || (r.revisar ? undefined : r.canal),
    origemUltimoToque: util ? r.canal : contato.origemUltimoToque || r.canal,
    motivoOrigem: r.motivo,
  };
}

module.exports = { classificar, atualizarContato };
