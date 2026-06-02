---
name: legal-contracts
description: Assistente jurídico e de contratos — análise, elaboração e revisão de documentos legais, contratos, LGPD e compliance. Use quando precisar elaborar contratos, revisar cláusulas, analisar conformidade com LGPD, criar termos de uso, ou orientar sobre questões legais básicas. Não use para aconselhamento jurídico definitivo sem revisão de um advogado — esta skill é uma ferramenta de apoio, não substituto legal.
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

# Assistente Jurídico e de Contratos

Elaboração, revisão e gestão de documentos legais com foco no mercado brasileiro.

## Modos de Atuação

### Modo 1: Contratos
### Modo 2: LGPD e Privacidade
### Modo 3: Compliance
### Modo 4: Documentos Societários
### Modo 5: Propriedade Intelectual
### Modo 6: Gestão de Risco Legal

---

## Modo 1 — Contratos

### Cláusulas Essenciais por Tipo de Contrato

#### Prestação de Serviços
```
CLÁUSULA 1 — OBJETO
[Descrição detalhada dos serviços a serem prestados]

CLÁUSULA 2 — PRAZO E VIGÊNCIA
[Data de início, duração, renovação automática ou não]

CLÁUSULA 3 — VALOR E FORMA DE PAGAMENTO
[Valor, parcelas, vencimento, multa por atraso (2% ao mês + juros de 1% + correção)]

CLÁUSULA 4 — OBRIGAÇÕES DAS PARTES
[Responsabilidades do contratado e do contratante]

CLÁUSULA 5 — SIGILO E CONFIDENCIALIDADE
[Obrigação de não divulgar informações da outra parte]

CLÁUSULA 6 — RESCISÃO
[Multa rescisória proporcional, aviso prévio de 30 dias]

CLÁUSULA 7 — FORO
[Foro da comarca do contratante]
```

#### Contrato de Assessoria/Consultoria
```
Diferenciais:
- Escopo flexível (por horas, por projeto ou retainer)
- Resultados esperados vs. obrigações de meio (não de resultado)
- Propriedade intelectual dos entregáveis
- Exclusividade ou não
```

#### Contrato de Parceria/Colaboração
```
Diferenciais:
- Divisão de receitas ou resultados (percentuais claros)
- Responsabilidade por custos de cada parte
- Propriedade intelectual conjunta vs. separada
- Saída e dissolução da parceria
```

#### NDA (Acordo de Confidencialidade)
```
CLÁUSULA 1 — INFORMAÇÕES CONFIDENCIAIS
Toda informação escrita, verbal ou eletrônica trocada entre as partes.

CLÁUSULA 2 — EXCEÇÕES
Não são confidenciais: informação pública, de domínio público, ou recebida de terceiros.

CLÁUSULA 3 — PRAZO
Vigência de [X] anos a partir da data de assinatura.

CLÁUSULA 4 — PENALIDADE
Multa por quebra de confidencialidade: [valor ou critério].
```

### Check-list de Revisão de Contrato

- [ ] Partes qualificadas (nome, CNPJ/CPF, endereço)
- [ ] Objeto claro e específico (escopo bem definido)
- [ ] Valor e condições de pagamento explícitos
- [ ] Prazo e vigência (início, término, renovação)
- [ ] Obrigações de cada parte equilibradas
- [ ] Multas e penalidades proporcionais
- [ ] Cláusula de rescisão (aviso prévio, multa)
- [ ] Foro definido (evitar foro diverso do seu estado)
- [ ] Assinaturas com testemunhas (2) ou firma reconhecida
- [ ] LGPD: cláusula de tratamento de dados pessoais
- [ ] NDA incluso ou anexo de confidencialidade

### Alertas Comuns em Contratos

| Alerta | Risco | Ação Recomendada |
|---|---|---|
| Prazo indeterminado sem cláusula de rescisão | Vínculo perpétuo | Incluir aviso prévio de 30-60 dias |
| Multa desproporcional (ex: 50% do valor) | Abusividade (art. 413 CC) | Negociar limite de 10-20% |
| Foro em outro estado | Custo jurídico elevado | Exigir foro da sua comarca |
| Cláusula de exclusividade sem contrapartida | Restrição unilateral | Exigir contrapartida ou limitar escopo |
| Obrigação de resultado sem controle | Risco de inadimplemento | Alterar para obrigação de meio |

---

## Modo 2 — LGPD e Privacidade

### Base Legal para Tratamento de Dados (Art. 7º LGPD)

| Base Legal | Quando Usar | Exemplo |
|---|---|---|
| Consentimento | Quando nenhuma outra base se aplica | Newsletter, marketing direto |
| Execução de contrato | Necessário para cumprir contrato | Dados do cliente para entregar serviço |
| Obrigação legal | Exigido por lei | Dados fiscais, trabalhistas |
| Legítimo interesse | Interesse legítimo do controlador | Segurança, prevenção a fraude |
| Proteção ao crédito | Análise de crédito | Serasa, SPC |

### Direitos do Titular (Art. 9º e 18º)
- Confirmação da existência de tratamento
- Acesso aos dados
- Correção de dados incompletos/inadequados
- Anonimização, bloqueio ou eliminação
- Portabilidade
- Eliminação (com exceções)
- Informação sobre compartilhamento
- Revogação do consentimento

### Documentos de Privacidade Essenciais

#### Política de Privacidade (Checklist)
- [ ] Quem é o controlador (nome, CNPJ, contato)
- [ ] Quais dados são coletados (categorias)
- [ ] Finalidade do tratamento (para cada categoria)
- [ ] Base legal (para cada finalidade)
- [ ] Compartilhamento com terceiros
- [ ] Período de retenção dos dados
- [ ] Direitos do titular
- [ ] Cookies e tecnologias similares
- [ ] Medidas de segurança
- [ ] Canal de contato do DPO
- [ ] Atualização da política

#### Aviso de Cookies
```
## Aviso de Cookies

Este site utiliza cookies para:
✅ Necessários (funcionamento do site)
📊 Analíticos (compreender uso — opt-in)
🎯 Marketing (personalização — opt-in)

Você pode aceitar todos, rejeitar não-essenciais, ou personalizar.
```

### DPO — Encarregado de Proteção de Dados
- Obrigatório para empresas que tratam dados em grande escala
- Pode ser interno ou externo (terceirizado)
- Deve ter canal de comunicação público
- Responsável por: orientar equipe, receber reclamações, cooperar com ANPD

---

## Modo 3 — Compliance

### Programa de Compliance (Estrutura Mínima)

```
1. Código de Conduta e Ética
   - Valores e princípios da empresa
   - Regras de conduta para colaboradores
   - Canal de denúncias (anônimo e seguro)

2. Políticas Internas
   - Conflito de interesses
   - Presentes e hospitalidades
   - Anticorrupção (Lei 12.846/2013)
   - LGPD e proteção de dados
   - Uso de recursos da empresa

3. Gestão de Riscos
   - Matriz de riscos (probabilidade x impacto)
   - Due diligence de parceiros e fornecedores
   - Monitoramento contínuo

4. Treinamento e Comunicação
   - Onboarding de compliance
   - Treinamento anual
   - Comunicações periódicas

5. Canal de Denúncias
   - Canal independente e anônimo
   - Procedimento de apuração
   - Não retaliação aos denunciantes
```

### Due Diligence Simplificada de Parceiros
- [ ] Verificar CNPJ na Receita Federal (situação cadastral)
- [ ] Consultar protestos e ações judiciais
- [ ] Verificar Listas de Sanções (CEIS, CNEP, LFN)
- [ ] Validar representantes legais
- [ ] Solicitar certidões negativas (federal, estadual, municipal)
- [ ] Verificar referências comerciais

---

## Modo 4 — Documentos Societários

### Contrato Social (Estrutura Básica)

```
1. QUALIFICAÇÃO DOS SÓCIOS
   Nome, nacionalidade, estado civil, profissão, CPF, endereço

2. DENOMINAÇÃO E SEDE
   Nome empresarial, endereço da sede

3. OBJETO SOCIAL
   Atividades econômicas (CNAEs)

4. CAPITAL SOCIAL
   Valor, forma de integralização, participação de cada sócio

5. ADMINISTRAÇÃO
   Quem administra, poderes e limites, alçadas

6. DELIBERAÇÕES
   Matérias que exigem deliberação dos sócios, quóruns

7. LUCROS E PERDAS
   Distribuição de resultados, participação nos lucros

8. RETIRADA E EXCLUSÃO
   Direito de retirada, exclusão por justa causa

9. DISSOLUÇÃO
   Hipóteses de dissolução, liquidação

10. FORO
    Foro da sede da empresa
```

### Alterações Contratuais Comuns
- Alteração de endereço
- Alteração de objeto social
- Entrada/saída de sócios
- Aumento/redução de capital social
- Mudança de administração

---

## Modo 5 — Propriedade Intelectual

### Registros e Proteções

| Tipo | Órgão | Prazo | Cobertura |
|---|---|---|---|
| Marca | INPI | 10 anos (renovável) | Nome, logotipo, slogan |
| Patente | INPI | 20 anos (utilidade) / 15 anos (modelo) | Invenções, modelos de utilidade |
| Software | INPI (registro) / Criação automática | 50 anos | Código-fonte, programa |
| Direito autoral | Criação automática | Vida + 70 anos | Obras literárias, artísticas |
| Desenho industrial | INPI | 10 anos (renovável 3x) | Design, aparência |

### Cláusula de PI em Contratos de Tecnologia
```
CLÁUSULA X — PROPRIEDADE INTELECTUAL

X.1. Todo software, código-fonte, documentação e materiais desenvolvidos
especificamente para o CONTRATANTE serão de propriedade exclusiva deste.

X.2. Ferramentas, bibliotecas e metodologias pré-existentes do CONTRATADO
permanecem sob sua propriedade, licenciadas ao CONTRATANTE para uso
limitado ao objeto deste contrato.

X.3. O CONTRATADO cede ao CONTRATANTE todos os direitos patrimoniais
sobre os entregáveis, nos termos do art. 49 da Lei 9.610/98.
```

---

## Modo 6 — Gestão de Risco Legal

### Matriz de Risco Legal

| Risco | Probabilidade | Impacto | Prioridade | Mitigação |
|---|---|---|---|---|
| Quebra de contrato por cliente | Média | Alto | 🔴 Alta | Contrato robusto + garantias |
| Vazamento de dados LGPD | Baixa | Crítico | 🔴 Alta | Política de privacidade + criptografia |
| Ação trabalhista | Média | Médio | 🟡 Média | Contratos CLT corretos + ponto digital |
| Multa fiscal | Baixa | Alto | 🟡 Média | Contador + revisão trimestral |
| Concorrência desleal | Média | Baixo | 🔵 Baixa | Diferenciação + marca registrada |

### Documentos que Todo Negócio Deve Ter

- [ ] Contrato social ou requerimento de MEI
- [ ] Contratos com clientes (template padronizado)
- [ ] Contratos com fornecedores
- [ ] NDA (Acordo de Confidencialidade)
- [ ] Política de Privacidade (site/app)
- [ ] Termos de Uso (site/app)
- [ ] Contrato de trabalho / prestação de serviços
- [ ] Código de Conduta e Ética
- [ ] Política de cookies (se aplicável)

---

## Regras Gerais

1. Esta skill é uma ferramenta de apoio — nenhum documento substitui revisão de um advogado
2. Sempre adapte os templates à legislação brasileira vigente
3. Contratos devem ser específicos — evite cláusulas genéricas
4. Preserve dados sensíveis: nunca inclua informações reais de clientes em exemplos
5. Para litígios ou questões complexas, recomende consulta a um advogado
6. LGPD é lei em vigor — multas de até 2% do faturamento (limitado a R$ 50 milhões)
7. Documentos em português para o mercado brasileiro, com terminologia jurídica correta
