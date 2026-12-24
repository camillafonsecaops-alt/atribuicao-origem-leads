# Atribuição de origem de leads

> Reconstrução com dados fictícios de um tipo de automação que já construí. Não contém código, dados ou regras de nenhuma empresa. Código de demonstração escrito com apoio de IA.

## Problema

Origem preenchida à mão vira "outros". Sem origem confiável, não dá para saber qual canal traz lead, oportunidade e receita.

## Solução

Regras ordenadas por força da evidência. A primeira que casa define o canal e grava o motivo.

```mermaid
flowchart TD
  A[Lead novo ou nova conversão] --> B{Código de indicação?}
  B -- sim --> I[Indicação]
  B -- não --> C{Sinal de anúncio?}
  C -- sim --> P[Mídia paga]
  C -- não --> D{E-mail, social ou busca?}
  D -- sim --> O[Canal correspondente]
  D -- não --> E{Há algum outro sinal?}
  E -- sim --> F[Outbound, Referência ou Direto]
  E -- não --> R[Revisão manual]
```

## Decisões de desenho

- **Primeiro e último toque separados.** O primeiro explica a descoberta; o último, o que trouxe a pessoa de volta.
- **Acesso direto não apaga canal.** Voltar digitando o endereço não muda quem gerou o interesse.
- **Sem sinal, sem palpite.** O registro vai para revisão.
- **Motivo gravado.** Toda classificação pode ser auditada.

## No CRM

A lógica cabe em um workflow com código customizado: dispara na criação do contato e em cada conversão, lê as propriedades de rastreamento, grava canal e motivo, e coloca os casos de revisão em uma lista.

## Executar

```bash
node --test atribuicao.test.js
```

## Limites

É atribuição por toque, não modelo multitoque com peso. Depende de UTMs padronizadas na origem.
