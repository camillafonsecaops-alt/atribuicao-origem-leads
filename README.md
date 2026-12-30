# De onde vem a receita: origem de leads e o efeito do modelo

> Reconstrução com dados fictícios de um tipo de automação que já construí. Não contém código, dados ou regras de nenhuma empresa. Código escrito com apoio de IA.

## Em um minuto

"Qual canal traz mais receita?" tem mais de uma resposta certa, e a escolha da conta muda para onde vai a verba.

Na base de exemplo, as mesmas 60 vendas dão ao **outbound 0% da receita pelo primeiro toque e 68% pelo último**. Quem olha um só modelo corre o risco de cortar o canal que descobre ou o canal que fecha.

![Quanto cada canal depende do modelo](imagens/amplitude.svg)

| Canal | Primeiro toque | Último toque | Linear | Por posição |
|---|---|---|---|---|
| Outbound | 0% | 68% | 27% | 31% |
| Busca orgânica | 53% | 6% | 25% | 28% |
| Social orgânico | 21% | 5% | 18% | 15% |
| E-mail | 0% | 17% | 13% | 11% |
| Mídia paga | 14% | 2% | 11% | 9% |
| Indicação | 12% | 2% | 6% | 7% |

Percentuais arredondados: a coluna "por posição" soma 101%.

## Como eu usaria isso em uma decisão

| Pergunta da liderança | Modelo que responde |
|---|---|
| O que faz gente nova nos descobrir? | Primeiro toque |
| O que ajuda a fechar? | Último toque |
| Como dividir a verba do trimestre? | Por posição, olhando a amplitude |

**Regra prática:** canal com amplitude de 20 pontos ou mais não recebe corte nem aumento de verba só pela atribuição. Primeiro, um teste: reduzir em uma região ou período e ver se a receita acompanha. Atribuição mostra quem estava presente. Não prova quem causou.

## Antes da receita, a origem precisa estar certa

Origem preenchida à mão vira "outros". A regra lê os sinais do mais forte para o mais fraco, para no primeiro que encontra e **grava o motivo**.

```mermaid
flowchart LR
  A[Lead novo ou nova conversão] --> B[Regras em ordem de evidência]
  B -- encontrou --> C[Canal e motivo gravados]
  B -- sem sinal --> D[Revisão manual]
  C --> E[Primeiro toque: nunca muda]
  C --> F[Último toque: sempre atualiza]
  E & F --> G[Receita por canal em quatro modelos]
```

- **Sem sinal, sem palpite.** Vai para revisão. O percentual de "não identificado" é o indicador de saúde da captura.
- **Acesso direto não apaga canal.** Voltar digitando o endereço não muda quem gerou o interesse.
- **Todo modelo soma a receita total.** Há um teste para isso. É o erro mais comum em planilha de atribuição.

## No HubSpot

O HubSpot já traz origem original e origem mais recente. Eu manteria as duas e acrescentaria só o que falta:

| Propriedade | Objeto | Para quê |
|---|---|---|
| `canal_primeiro_toque`, `canal_ultimo_toque` | Contato | Canal nos nomes que o negócio usa |
| `motivo_origem` | Contato | Auditar a classificação |
| `jornada_canais` | Negócio | Sequência de toques, copiada na criação do negócio para não mudar depois |

A classificação roda em código personalizado, na criação e em cada conversão. A repartição da receita roda fora do CRM, no painel, porque é análise e não processo.

## Executar

```bash
npm run relatorio   # tabela comparativa e gráfico
npm test            # 9 testes
```

Node.js 20 ou mais novo, sem dependências.

## Limites

- Só enxerga toque registrado. Conversa em evento, indicação informal e boca a boca ficam de fora.
- Depende de UTM padronizada. Sem uma tabela única de nomes, o melhor código classifica errado.
- As jornadas foram geradas para mostrar o efeito do modelo. Os percentuais não representam mercado.
