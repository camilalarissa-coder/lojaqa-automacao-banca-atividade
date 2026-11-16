# LojaQA — Automação de Testes com Playwright

Projeto de automação de testes E2E e API da aplicação LojaQA, desenvolvido com **Playwright e TypeScript** como atividade do FAP 2026.

O objetivo é validar funcionalidades da aplicação por meio de testes automatizados, verificando o comportamento da interface, a persistência de dados no carrinho e a integridade das respostas das APIs.

## Tecnologias utilizadas

- [Playwright](https://playwright.dev/) — automação de testes E2E e API.
- [TypeScript](https://www.typescriptlang.org/) — linguagem utilizada no desenvolvimento dos testes.
- Node.js e npm — ambiente de execução e gerenciamento de dependências.

## Estrutura do projeto

```text
lojaqa-automacao-banca/
├── pages/
│   ├── CarrinhoPage.ts
│   └── WikipediaPage.ts
├── tests/
│   ├── e2e/
│   │   ├── wikipedia.spec.ts
│   │   └── modulo-04.spec.ts
│   └── api/
│       ├── viacep.spec.ts
│       └── carrinho-api.spec.ts
├── playwright.config.ts
├── package.json
├── package-lock.json
└── README.md
```

## Pré-requisitos

Antes de executar os testes, é necessário ter instalado:

- Node.js (versão compatível com o projeto).
- npm (instalado junto com o Node.js).
- Git.

## Instalação

1. Clone o repositório:

```bash
git clone https://github.com/debbtrbl/lojaqa-automacao-banca.git
```

2. Acesse a pasta do projeto:

```bash
cd lojaqa-automacao-banca
```

3. Instale as dependências:

```bash
npm install
```

4. Instale o navegador Chromium utilizado nos testes:

```bash
npx playwright install chromium
```

## Execução dos testes

Os testes podem ser executados utilizando os atalhos configurados no `package.json` ou diretamente pelos comandos do Playwright.

### Executar todos os testes

```bash
npm test
```

ou

```bash
npx playwright test
```

## Execução dos testes

Os testes podem ser executados utilizando os atalhos configurados no `package.json` ou diretamente pelos comandos do Playwright.

### 1. Testes E2E — Carrinho


Executar com o navegador visível:

```bash
npm run test:headed tests/e2e/modulo-04.spec.ts
```

ou

```bash
npx playwright test tests/e2e/modulo-04.spec.ts --headed
```

### 2. Testes de API — Carrinho


```bash
npm test tests/api/carrinho-api.spec.ts
```

ou

```bash
npx playwright test tests/api/carrinho-api.spec.ts
```

### 3. Testes do desafio — E2E

**Wikipedia:**

Executar com o navegador visível:

```bash
npm run test:headed tests/e2e/wikipedia.spec.ts
```

ou

```bash
npx playwright test tests/e2e/wikipedia.spec.ts --headed
```

### 4. Testes do desafio — API

**ViaCEP:**

```bash
npm test tests/api/viacep.spec.ts
```

ou

```bash
npx playwright test tests/api/viacep.spec.ts
```

### Relatórios

Para abrir a interface interativa do Playwright:

```bash
npm run test:ui
```

Para visualizar o relatório HTML da execução:

```bash
npm run test:report
```

### 2. Atalhos configurados no package.json

Para facilitar a execução, foram configurados os seguintes scripts:

| Comando | Descrição |
|---|---|
| `npm test` | Executa todos os testes. |
| `npm run test:headed` | Executa os testes com o navegador visível. |
| `npm run test:ui` | Abre a interface interativa do Playwright. |
| `npm run test:report` | Abre o relatório HTML da última execução. |

Também é possível executar um arquivo específico utilizando os atalhos:

```bash
npm test tests/e2e/wikipedia.spec.ts
```

```bash
npm run test:headed tests/e2e/wikipedia.spec.ts
```

## Casos de teste

### Módulo 04 — Carrinho (E2E)

Os testes verificam a adição de produtos, a persistência das informações após atualizar a página e a exibição correta do carrinho vazio.

| Caso de teste | Descrição |
|---|---|
| CT-01 | Verificar a adição de produtos ao carrinho. |
| CT-02 | Verificar a persistência dos produtos após atualizar a página (F5). |
| CT-03 | Verificar a exibição correta do carrinho vazio. |

**Validações realizadas:**
- Quantidade dos produtos adicionados.
- Cálculo do subtotal.
- Persistência dos produtos no `localStorage`.
- Comportamento do carrinho após recarregar a página.

### API — Categorias e Carrinho

Os testes verificam os endpoints de categorias, produtos e checkout da LojaQA.

| Caso de teste | Método | Descrição |
|---|---|---|
| CT-API-01 | GET | Consultar as categorias disponíveis na loja. |
| CT-API-02 | GET | Consultar os produtos disponíveis para compra. |
| CT-API-03 | POST | Finalizar uma compra com produtos válidos. |
| CT-API-04 | POST | Rejeitar checkout sem autenticação. |
| CT-API-05 | POST | Rejeitar checkout com carrinho vazio. |
| CT-API-06 | POST | Rejeitar checkout com quantidade zero. |

**Validações realizadas:**
- Status Code das respostas.
- Headers e tipo de conteúdo.
- Estrutura e integridade do JSON.
- Tipos e valores dos dados retornados.
- Autenticação e regras de validação do checkout.

**Observação:** como não foi identificado um endpoint específico para o carrinho, sua persistência é validada por meio dos testes E2E. A API `/orders` é utilizada para validar a finalização da compra.

### Testes externos — Wikipedia (E2E)

| Caso de teste | Descrição |
|---|---|
| CT-EXT-01 | Pesquisar e acessar um artigo na Wikipedia, validando seu título e conteúdo principal. |

### Testes externos — ViaCEP (API)

| Caso de teste | Descrição |
|---|---|
| CT-API-EXT-01 | Consultar um CEP válido e validar os dados da Rua da Guia, em Recife/PE. |
| CT-API-EXT-02 | Consultar um CEP inexistente e validar o retorno de erro da API. |

**Validações realizadas:**
- Status Code.
- Content-Type.
- Dados do endereço retornados no JSON.
- Tratamento de CEP inexistente.

## Evidências dos testes

As evidências das execuções podem ser apresentadas por meio de:

- Capturas de tela dos testes E2E.
- Saída do console durante a execução dos testes de API.
- Relatório HTML gerado pelo Playwright.

Para gerar o relatório, execute:

```bash
npm test
```

Em seguida, abra:

```bash
npm run test:report
```

O relatório apresenta os resultados das execuções, incluindo testes aprovados, reprovados e detalhes de eventuais falhas.

## Equipe

Projeto desenvolvido em equipe como atividade do **FAP 2026 — Formação Acelerada em Programação**.

Repositório: [lojaqa-automacao-banca](https://github.com/debbtrbl/lojaqa-automacao-banca)