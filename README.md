# abi-teste-tecnico

Projeto de automação de testes desenvolvido como parte de um desafio técnico, utilizando Cypress e JavaScript para validar funcionalidades de uma aplicação web e de sua API.

## Tecnologias utilizadas

- **JavaScript** — linguagem utilizada no desenvolvimento dos testes.
- **Cypress** — framework de automação de testes.
- **Node.js e npm** — ambiente de execução e gerenciamento de dependências.
- **ServeRest** — aplicação utilizada como alvo dos testes.
- **dotenv** — gerenciamento de variáveis de ambiente.

## Cenários automatizados

O projeto contempla seis cenários de teste, divididos entre frontend e API.

### Frontend

| ID | Cenário | Descrição |
|---|---|---|
| FE-001 | Cadastro de usuário | Validar o cadastro de um novo usuário pela interface. |
| FE-002 | Lista de compras | Validar a adição de um produto à lista de compras. |
| FE-003 | Filtro de produtos | Validar a pesquisa de produtos pelo nome. |

### API

| ID | Cenário | Descrição |
|---|---|---|
| API-001 | Concluir compra | Validar a finalização de uma compra. |
| API-002 | Cancelar compra | Validar o cancelamento de uma compra e a restauração do estoque. |
| API-003 | Buscar carrinho | Validar a consulta de um carrinho pelo seu identificador. |

## Arquitetura do projeto

A estrutura foi organizada para promover separação de responsabilidades, reutilização de código e facilidade de manutenção.

- **Page Objects (POM):** encapsulam os seletores e as interações com as páginas da aplicação.
- **Service Layer:** centraliza as requisições HTTP utilizadas nos testes.
- **Factories:** geram dados dinâmicos para a execução dos cenários, como usuários e carrinhos.
- **Testes independentes:** cada cenário prepara seus próprios dados e realiza a limpeza necessária ao final da execução.

## Estrutura de pastas

```text
abi-teste-tecnico/
├── cypress/
│   ├── e2e/
│   │   ├── api/
│   │   │   └── carrinhos.cy.js
│   │   └── frontend/
│   │       ├── cadastro-usuario.cy.js
│   │       ├── filtro-produtos.cy.js
│   │       └── lista-compras.cy.js
│   ├── fixtures/
│   └── support/
│       ├── factories/
│       │   ├── CartFactory.js
│       │   └── UserFactory.js
│       ├── pages/
│       │   ├── CadastroPage.js
│       │   ├── CarrinhoPage.js
│       │   ├── HomePage.js
│       │   └── LoginPage.js
│       ├── services/
│       │   ├── CartService.js
│       │   ├── ProductService.js
│       │   └── UserService.js
│       ├── commands.js
│       └── e2e.js
├── .env.example
├── .gitignore
├── cypress.config.js
├── package.json
├── package-lock.json
└── README.md
```

## Configuração do ambiente

### Pré-requisitos

- Node.js instalado.
- npm instalado.

### 1. Clonar o repositório

```bash
git clone https://github.com/abas0/abi-teste-tecnico.git
```

### 2. Acessar a pasta do projeto

```bash
cd abi-teste-tecnico
```

### 3. Instalar as dependências

```bash
npm install
```

### 4. Configurar as variáveis de ambiente

Crie um arquivo `.env` na raiz do projeto, utilizando o `.env.example` como referência.

No PowerShell:

```powershell
Copy-Item .env.example .env
```

Configure as URLs:

```env
FRONT_URL=https://front.serverest.dev
API_URL=https://serverest.dev
```

O arquivo `.env` contém configurações locais e não deve ser versionado.

## Execução dos testes

### Abrir a interface do Cypress

```bash
npx cypress open
```

### Executar todos os testes

```bash
npx cypress run
```

### Executar somente os testes de frontend

```bash
npx cypress run --spec "cypress/e2e/frontend/**/*.cy.js"
```

### Executar somente os testes de API

```bash
npx cypress run --spec "cypress/e2e/api/**/*.cy.js"
```

## Considerações técnicas

- Os testes utilizam dados dinâmicos para evitar dependência de informações fixas.
- Cada cenário realiza sua própria preparação de dados.
- Os usuários criados durante a execução são removidos ao final dos testes.
- As interações com a interface são centralizadas nos Page Objects.
- As chamadas à API são organizadas em classes de serviço.
- A configuração das URLs é externalizada por meio de variáveis de ambiente.

## Status dos testes

| Categoria | Cenários | Resultado |
|---|---:|---|
| Frontend | 3 | Aprovados |
| API | 3 | Aprovados |
| **Total** | **6** | **6 aprovados** |
