---
name: financial-management
description: Gestão financeira empresarial — fluxo de caixa, DRE, orçamento, precificação, tributos e planejamento financeiro para PMEs. Use quando precisar estruturar fluxo de caixa, calcular preço de venda, elaborar DRE, planejar orçamento, ou organizar finanças da empresa. Não use para declaração de imposto de renda, contabilidade fiscal definitiva, ou auditoria — esta skill é ferramenta de gestão, não substituto de contador.
license: MIT
metadata:
  author: synaptic
  version: '1.0'
  platform:
    - opencode
    - claude
    - gemini
    - codex
  language: pt-BR
---

# Gestão Financeira Empresarial

Controle, planejamento e análise financeira para pequenas e médias empresas.

## Modos de Atuação

### Modo 1: Fluxo de Caixa
### Modo 2: DRE (Demonstração de Resultados)
### Modo 3: Precificação e Margem
### Modo 4: Orçamento e Planejamento
### Modo 5: Tributação Básica
### Modo 6: Indicadores Financeiros

---

## Modo 1 — Fluxo de Caixa

### Estrutura de Fluxo de Caixa

```
## FLUXO DE CAIXA — [MÊS/ANO]

### Saldo Inicial: R$ [valor]

### ENTRADAS
| Data Prevista | Descrição | Cliente | Valor | Status |
|---|---|---|---|---|
| [data] | [serviço/produto] | [cliente] | R$ [valor] | 📥 Recebido |
| [data] | [serviço/produto] | [cliente] | R$ [valor] | ⏳ A Receber |
| | **Total Entradas** | | **R$ [valor]** | |

### SAÍDAS
| Data Prevista | Descrição | Categoria | Valor | Status |
|---|---|---|---|---|
| [data] | [fornecedor/despesa] | [categoria] | R$ [valor] | 💳 Pago |
| [data] | [fornecedor/despesa] | [categoria] | R$ [valor] | ⏳ A Pagar |
| | **Total Saídas** | | **R$ [valor]** | |

### Saldo Final: R$ [valor]
```

### Categorias de Despesas

| Categoria | Exemplos |
|---|---|
| 📌 **Administrativo** | Material de escritório, assinaturas, softwares |
| 👥 **Pessoal** | Salários, pró-labore, benefícios, encargos |
| 🏢 **Escritório** | Aluguel, condomínio, internet, energia |
| 📢 **Marketing** | Anúncios, conteúdo, eventos, brindes |
| 🖥 **TI** | Hospedagem, domínios, ferramentas, equipamentos |
| ✈ **Viagem** | Passagens, hotel, alimentação, transporte |
| 📚 **Educação** | Cursos, certificações, livros |
| ⚖ **Jurídico** | Contador, honorários, registros |

### Regra 50-30-20 para PMEs

- **50%** — Custos operacionais (pessoal, aluguel, despesas fixas)
- **30%** — Investimento e crescimento (marketing, TI, inovação)
- **20%** — Reserva e lucro (emergências, distribuição de lucros)

### Previsão de Fluxo de Caixa (90 dias)

| Semana | Previsão Entradas | Previsão Saídas | Saldo Projetado |
|---|---|---|---|
| Semana 1 | R$ [valor] | R$ [valor] | R$ [valor] |
| Semana 2 | R$ [valor] | R$ [valor] | R$ [valor] |
| ... | | | |

**Regras:**
- Se saldo projetado < 3 meses de despesas: alerta de risco
- Se saldo projetado < 1 mês: emergência — corte despesas ou busque receita
- Mantenha reserva de emergência de 6 meses de despesas fixas

---

## Modo 2 — DRE (Demonstração de Resultados)

### Estrutura DRE Simples

```
## DRE — [PERÍODO]

### 1. RECEITA OPERACIONAL BRUTA
▶ Vendas de produtos/serviços                    R$ [valor]
▶ Deduções (impostos sobre vendas)               (R$ [valor])
### = Receita Operacional Líquida                 R$ [valor]

### 2. CUSTOS
▶ Custos diretos (matéria-prima, mão de obra)    (R$ [valor])
▶ Custos de entrega/produção                      (R$ [valor])
### = Lucro Bruto                                  R$ [valor]
### Margem Bruta                                   [%]

### 3. DESPESAS OPERACIONAIS
▶ Despesas com vendas (comissões, marketing)      (R$ [valor])
▶ Despesas administrativas (aluguel, salários)    (R$ [valor])
▶ Despesas financeiras (juros, taxas)             (R$ [valor])
▶ Depreciação e amortização                       (R$ [valor])
### = Lucro Operacional (EBIT)                     R$ [valor]

### 4. RESULTADO LÍQUIDO
▶ Receitas/despesas não operacionais              R$ [valor]
▶ Imposto de renda e contribuição social          (R$ [valor])
### = Lucro Líquido                                R$ [valor]
### Margem Líquida                                 [%]
```

### Análise Vertical e Horizontal

**Análise Vertical** (cada item como % da receita líquida):
```
Receita Líquida:          100%
Custos:                   -35%
Lucro Bruto:              65%
Despesas Operacionais:    -40%
Lucro Líquido:            25%
```

**Análise Horizontal** (comparação com períodos anteriores):
```
                Mês 1      Mês 2      Variação
Receita        R$ 100k    R$ 120k     +20%
Custos         R$ 35k     R$ 40k      +14%
Lucro Líquido  R$ 25k     R$ 32k      +28%
```

---

## Modo 3 — Precificação e Margem

### Cálculo de Preço de Venda

```
### Método 1: Markup sobre custo

Preço de Venda = Custo Unitário / (1 - Margem Desejada)

Exemplo:
Custo unitário: R$ 100
Margem desejada: 40%
Preço de venda = 100 / (1 - 0,40) = 100 / 0,60 = R$ 166,67

### Método 2: Custo + Margem (markup multiplicador)

Markup = 1 / (1 - Margem Desejada)

Exemplo:
Margem desejada: 40%
Markup = 1 / 0,60 = 1,67
Preço de venda = R$ 100 × 1,67 = R$ 167
```

### Planilha de Precificação de Serviço

```
## Precificação — [NOME DO SERVIÇO]

### Custos Diretos (por entrega)
▶ Horas de trabalho: [horas] × R$ [valor/hora] = R$ [valor]
▶ Materiais/ferramentas: R$ [valor]
▶ Total Custos Diretos: R$ [valor]

### Custos Indiretos (rateio mensal)
▶ Aluguel: R$ [valor] ÷ [entregas/mês] = R$ [valor]
▶ Adm/gestão: R$ [valor] ÷ [entregas/mês] = R$ [valor]
▶ Marketing: R$ [valor] ÷ [entregas/mês] = R$ [valor]
▶ Total Custos Indiretos por entrega: R$ [valor]

### Custo Total por Entrega: R$ [valor]

### Preço de Venda
▶ Custo Total: R$ [valor]
▶ Margem Desejada: [%]
▶ Markup: [índice]
▶ Preço de Venda: R$ [valor]
```

### Valor da Hora de Trabalho

```
## Cálculo da Hora

### Salário desejado: R$ [valor/mês]
### Custos do contratante (CLT): +70% sobre salário
▶ Salário + Encargos: R$ [valor] × 1,7 = R$ [valor]
▶ Custos indiretos (estrutura): +30%
▶ Custo total/mês: R$ [valor]
▶ Dias úteis/mês: 21
▶ Horas/dia: 8
▶ Horas/mês: 168
▶ Custo por hora: R$ [custo total] ÷ 168 = R$ [valor]
▶ Hora vendida (x2 ou x3 para margem): R$ [valor] × 2,5 = R$ [valor]
```

### Precificação de Projetos (3 modelos)

| Modelo | Quando Usar | Como Calcular |
|---|---|---|
| Preço fixo | Escopo bem definido | Horas estimadas × valor hora × 1,3 (risco) |
| Preço por hora | Escopo variável | Horas reais × valor hora (faturado semanalmente) |
| Retainer mensal | Trabalho contínuo | Pacote de horas/mês com desconto de 10-20% |
| Preço por resultado | Alto valor percebido | % do ganho gerado para o cliente |

---

## Modo 4 — Orçamento e Planejamento

### Orçamento Anual (Template)

```
## ORÇAMENTO — [ANO]

### RECEITAS PROJETADAS
| Mês | Produto A | Produto B | Serviços | Total |
|---|---|---|---|---|
| Jan | R$ [valor] | R$ [valor] | R$ [valor] | R$ [valor] |
| Fev | R$ [valor] | R$ [valor] | R$ [valor] | R$ [valor] |
| ... | | | | |
| **Total** | | | | **R$ [valor]** |

### DESPESAS PROJETADAS
| Categoria | Jan | Fev | ... | Total |
|---|---|---|---|---|
| Pessoal | | | | |
| Escritório | | | | |
| Marketing | | | | |
| TI | | | | |
| **Total** | | | | **R$ [valor]** |

### RESULTADO PROJETADO
▶ Total Receitas: R$ [valor]
▶ Total Despesas: R$ [valor]
▶ Lucro Projetado: R$ [valor]
▶ Margem: [%]
```

### Orçamento vs Realizado (Acompanhamento)

```
## ACOMPANHAMENTO ORÇAMENTÁRIO — [MÊS]

| Categoria | Orçado | Realizado | Diferença | % |
|---|---|---|---|---|
| Receitas | R$ [valor] | R$ [valor] | R$ [valor] | [%] |
| Pessoal | R$ [valor] | R$ [valor] | R$ [valor] | [%] |
| Marketing | R$ [valor] | R$ [valor] | R$ [valor] | [%] |
| ... | | | | |

### Análise
▶ Variação positiva: [o que superou expectativa]
▶ Variação negativa: [o que precisa de atenção]
▶ Ações corretivas: [o que fazer]
```

---

## Modo 5 — Tributação Básica

### Regimes Tributários (Brasil)

| Regime | Faturamento Anual | Alíquota | Ideal para |
|---|---|---|---|
| **MEI** | Até R$ 81.000 | ~R$ 70/mês fixo | Profissionais autônomos |
| **Simples Nacional** | Até R$ 4,8 milhões | 4% a 33% (anexos) | PMEs em geral |
| **Lucro Presumido** | Até R$ 78 milhões | ~11,33% a 16,33% | Empresas com margem alta |
| **Lucro Real** | Sem limite | Variável | Empresas com margem baixa ou obrigadas por lei |

### Anexos do Simples Nacional (2026)

| Anexo | Atividades | Alíquota Inicial | Alíquota Final |
|---|---|---|---|
| I | Comércio | 4,00% | 19,00% |
| II | Indústria | 4,50% | 20,00% |
| III | Serviços (instalação, reparação) | 6,00% | 33,00% |
| IV | Serviços (locação, administração) | 4,50% | 33,00% |
| V | Serviços (advocacia, engenharia, TI) | 15,50% | 30,00% |

### Obrigações Fiscais Mensais (PME Simples Nacional)

- [ ] DAS (Documento de Arrecadação do Simples) — até dia 20
- [ ] NF-e (Nota Fiscal Eletrônica) — emissão a cada venda
- [ ] PGDAS-D (declaração mensal) — até dia 20
- [ ] Folha de pagamento e GFIP/SEFIP — até dia 7
- [ ] Livro Caixa (escrituração mensal)

### Calendário Tributário Resumido

| Data | Obrigação |
|---|---|
| Dia 7 | GFIP, recolhimento FGTS |
| Dia 15 | IRRF, CSLL, PIS, COFINS (Lucro Presumido) |
| Dia 20 | DAS (Simples Nacional), PGDAS-D |
| Dia 25 | ICMS (substituição tributária) |
| Último dia útil | Declaração de ISS (municipal) |

---

## Modo 6 — Indicadores Financeiros

### Principais KPIs Financeiros

| Indicador | Fórmula | Referência Saudável |
|---|---|---|
| **Margem Bruta** | (Receita - Custos) / Receita | > 40% (serviço) / > 20% (produto) |
| **Margem Líquida** | Lucro Líquido / Receita | > 10% |
| **Ponto de Equilíbrio** | Custos Fixos / Margem de Contribuição | Saber o mínimo para não ter prejuízo |
| **ROI** | (Ganho - Investimento) / Investimento | > 100% |
| **Ticket Médio** | Receita Total / Nº de Clientes | Aumentar ao longo do tempo |
| **Churn Rate** | Clientes Perdidos / Total de Clientes | < 5% ao mês |
| **LTV** | Ticket Médio × Tempo de Retenção (meses) | > 3x CAC |
| **CAC** | Custos de Vendas e Marketing / Novos Clientes | < 1/3 do LTV |

### Cálculo do Ponto de Equilíbrio

```
## Ponto de Equilíbrio

Custos Fixos Mensais: R$ [valor]
Margem de Contribuição: [%]

Ponto de Equilíbrio = Custos Fixos / Margem de Contribuição

Exemplo:
Custos Fixos: R$ 15.000
Margem de Contribuição: 40%
Ponto de Equilíbrio = 15.000 / 0,40 = R$ 37.500/mês

Significa que você precisa faturar R$ 37.500/mês
para cobrir todos os custos — sem lucro, sem prejuízo.
```

### Dashboard Financeiro (Mensal)

```
## DASHBOARD — [MÊS/ANO]

### Resumo
▶ Faturamento: R$ [valor] (vs mês ant: [%])
▶ Lucro Líquido: R$ [valor] (margem: [%])
▶ Saldo em Caixa: R$ [valor]
▶ Ticket Médio: R$ [valor]
▶ Ponto de Equilíbrio: R$ [valor]
▶ Dias de Caixa: [dias úteis]

### Tendências (últimos 3 meses)
📈 Faturamento: [subiu/caiu/estável]
📉 Despesas: [subiram/caíram]
💰 Margem: [melhorou/piorou]
```

### Check-list de Saúde Financeira Mensal

- [ ] Fluxo de caixa do mês está positivo?
- [ ] Contas a receber vs. a pagar estão equilibradas?
- [ ] Margem líquida está acima de 10%?
- [ ] Faturamento está acima do ponto de equilíbrio?
- [ ] DAS/Impostos do mês foram pagos?
- [ ] Reserva de emergência cobre 6 meses de despesas?
- [ ] Todos os clientes pagaram dentro do prazo?
- [ ] Alguma despesa inesperada surgiu?
- [ ] Churn do mês ficou abaixo de 5%?
- [ ] Algo precisa ser ajustado para o próximo mês?

---

## Regras Gerais

1. Separe contas pessoais de contas da empresa — essa é a regra número 1
2. Mantenha registros organizados: contas a pagar e receber sempre atualizados
3. Todo gasto deve ter nota fiscal ou comprovante
4. O lucro não é seu salário — defina pró-labore separado
5. Impostos são custo, não surpresa — provisione todo mês
6. Reveja preços a cada 6 meses (inflação, custos, mercado)
7. Reserva de emergência de 6 meses não é negociável
8. Para o mercado brasileiro: atente-se ao anexo correto do Simples Nacional e ao CNAE adequado
