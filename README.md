# Testes automatizados E2E do BugBank com Cypress

![CI Status](https://github.com/jose-wolf/josewolf-bugbank/actions/workflows/ci.yaml/badge.svg)

Este projeto contém testes automatizados ponta a ponta (E2E) da aplicação [BugBank](https://bugbank.netlify.app/), desenvolvidos com Cypress no padrão **Page Object Model (POM)**, com o objetivo de validar seus principais fluxos funcionais, regras de negócio, navegação e cenários negativos.

## Tecnologias e Ferramentas utilizadas

- **Linguagem:** TypeScript (Node.js)
- **Navegador:** Mozilla Firefox (headless no CLI e CI)
- **Framework de Automação:** Cypress v16.5.0
- **Padrão de Projeto:** Page Object Model (POM)
- **Integração Contínua (CI):** GitHub Actions

## Estrutura do projeto

```text
josewolf-bugbank/
├── .github/
│   └── workflows/
│       └── ci.yaml
├── cypress/
│   ├── e2e/
│   │   ├── cadastro.cy.ts
│   │   ├── extrato.cy.ts
│   │   ├── home.cy.ts
│   │   ├── login.cy.ts
│   │   └── transferencia.cy.ts
│   ├── fixtures/
│   │   └── usuarios.json
│   └── support/
│       ├── commands.ts
│       ├── e2e.ts
│       ├── types.ts
│       └── pages/
│           ├── BasePage.ts
│           ├── CadastroPage.ts
│           ├── ExtratoPage.ts
│           ├── HomePage.ts
│           ├── LoginPage.ts
│           └── TransferenciaPage.ts
├── .gitignore
├── cypress.config.ts
├── package.json
├── package-lock.json
├── tsconfig.json
└── README.md
```

- **.github/workflows/ci.yaml:** configura o pipeline de Integração Contínua (CI) no GitHub Actions para verificação de tipagem TypeScript, execução automática dos testes e publicação de screenshots em caso de falha.
- **cypress/e2e/:** contém as suítes e os cenários de teste automatizados organizados por funcionalidade.
- **cypress/fixtures/usuarios.json:** centraliza as massas de dados de usuários e contas utilizadas nos testes.
- **cypress/support/types.ts:** centraliza as interfaces e tipos TypeScript compartilhados entre fixtures, Page Objects, comandos customizados e specs.
- **cypress/support/commands.ts:** define e tipa (`Cypress.Chainable`) os comandos customizados reutilizáveis (`cy.criarConta` e `cy.criarContaELogar`) para agilizar a preparação dos cenários.
- **cypress/support/pages/:** implementa os Page Objects tipados da aplicação, com `BasePage.ts` centralizando ações e validações comuns (modais, botão Voltar, botão Sair e mensagens de campo obrigatório).
- **cypress.config.ts:** configura `baseUrl`, resolução da viewport (`1280x800`) e `experimentalRunAllSpecs: true`.
- **tsconfig.json:** configura o compilador TypeScript com tipagem estrita (`strict: true`) e definições do Cypress.
- **package.json:** define as dependências e scripts de execução do Cypress e verificação de tipos (`typecheck`).

## Pré-requisitos

Antes de executar o projeto localmente, é necessário ter instalado:

- Node.js 22+
- npm
- Git
- Mozilla Firefox

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone https://github.com/jose-wolf/josewolf-bugbank.git
cd josewolf-bugbank
```

### 2. Instalar as dependências

```bash
npm install
```

### 3. Executar os testes

Para executar todos os testes em modo headless (Firefox):

```bash
npm run cy:run
```

Para executar somente uma suíte específica:

```bash
npx cypress run --browser firefox --headless --spec cypress/e2e/login.cy.ts
```

Para validar a tipagem TypeScript sem rodar o navegador:

```bash
npm run typecheck
```

Para abrir o Cypress em modo interativo (com a opção **Run all specs** habilitada):

```bash
npm run cy:open
```

## Integração Contínua (CI)

O projeto possui um pipeline de **Integração Contínua (CI)** configurado com **GitHub Actions** (`.github/workflows/ci.yaml`).

A cada `push` ou `pull_request` na branch `main` (ou manualmente via `workflow_dispatch`), o workflow:
1. Provisiona um ambiente Ubuntu Linux na nuvem;
2. Configura o Node.js 22 e instala as dependências com `npm ci`;
3. Valida a tipagem TypeScript com `npm run typecheck`;
4. Instala o binário do Cypress (`npx cypress install`);
5. Executa todas as suítes de testes E2E no Firefox Headless (`npm run cy:run`);
6. Publica os screenshots capturados em caso de falha como artefato (`cypress-screenshots`) na aba **Actions** do GitHub.

## Cenários cobertos

### Cadastro (`cadastro.cy.ts`)

| ID | Cenário | Tipo | Resultado esperado |
| --- | --- | --- | --- |
| CAD-001 | Cadastrar conta sem saldo inicial | Positivo | Conta é criada, número/dígito são exibidos no modal e login na Home mostra saldo `R$ 0,00` |
| CAD-002 | Cadastrar conta com saldo inicial | Positivo | Conta é criada com toggle ativo e login na Home mostra saldo `R$ 1.000,00` |
| CAD-003 | Não permitir cadastro com campo Nome vazio | Negativo | Modal exibe `"Nome não pode ser vazio."` |
| CAD-004 | Não permitir cadastro com campo Email vazio | Negativo | Campo `email` exibe `"É campo obrigatório"` |
| CAD-005 | Não permitir cadastro com campo Senha vazio | Negativo | Campo `password` exibe `"É campo obrigatório"` |
| CAD-006 | Não permitir cadastro com Confirmação de senha vazia | Negativo | Campo `passwordConfirmation` exibe `"É campo obrigatório"` |
| CAD-007 | Não permitir cadastro com senha e confirmação diferentes | Negativo | Modal exibe `"As senhas não são iguais."` |
| CAD-008 | Retornar para a tela de login pelo botão Voltar ao login | Positivo | Usuário retorna para a tela de login (`/`) |

### Login e Logout (`login.cy.ts`)

| ID | Cenário | Tipo | Resultado esperado |
| --- | --- | --- | --- |
| LOGIN-001 | Realizar login com usuário cadastrado e depois fazer logout | Positivo | Usuário acessa a Home com nome, conta e saldo corretos e retorna ao login ao clicar em Sair |
| LOGIN-002 | Não permitir login para usuário não cadastrado | Negativo | Modal exibe `"Usuário ou senha inválido. Tente novamente ou verifique suas informações!"` e mantém usuário na tela de login |
| LOGIN-003 | Não permitir login com senha incorreta | Negativo | Modal exibe `"Usuário ou senha inválido. Tente novamente ou verifique suas informações!"` e mantém usuário na tela de login |
| LOGIN-004 | Não permitir login com ambos os campos vazios | Negativo | Campos `email` e `password` exibem `"É campo obrigatório"` |
| LOGIN-005 | Não permitir login preenchendo apenas Email ou apenas Senha | Negativo | Apenas o campo vazio exibe `"É campo obrigatório"` e usuário permanece na tela de login |

### Home e Navegação (`home.cy.ts`)

| ID | Cenário | Tipo | Resultado esperado |
| --- | --- | --- | --- |
| HOME-001 | Exibir todos os menus principais na tela Home | Positivo | Botões Transferência, Pagamentos, Extrato, Saque e Sair ficam visíveis junto com nome, conta e saldo |
| HOME-002 | Exibir modal ao clicar em Pagamentos | Positivo | Modal exibe `"Funcionalidade em desenvolvimento"` e, ao fechar, dados da Home permanecem intactos |
| HOME-003 | Exibir modal ao clicar em Saque | Positivo | Modal exibe `"Funcionalidade em desenvolvimento"` e, ao fechar, dados da Home permanecem intactos |
| HOME-004 | Acessar Transferência e retornar pelo botão Voltar | Positivo | Tela `/transfer` é carregada e botão Voltar retorna à Home com saldo intacto |
| HOME-005 | Acessar Extrato e retornar pelo botão Voltar | Positivo | Tela `/bank-statement` é carregada e botão Voltar retorna à Home com saldo intacto |
| HOME-006 | Encerrar sessão pelo botão Sair a partir da Home | Positivo | Usuário é redirecionado para a tela de login (`/`) |

### Transferência (`transferencia.cy.ts`)

| ID | Cenário | Tipo | Resultado esperado |
| --- | --- | --- | --- |
| TRANSF-001 | Realizar transferência válida entre contas | Positivo | Modal exibe `"Transferencia realizada com sucesso"`, saldo da origem cai para `R$ 800,00` e destino sobe para `R$ 1.200,00` |
| TRANSF-002 | Realizar transferência com valor exatamente igual ao saldo (valor limite) | Positivo | Transferência de `R$ 1.000,00` é concluída e saldo da origem fica `R$ 0,00` |
| TRANSF-003 | Não permitir transferência com valor maior que o saldo disponível | Negativo | Modal exibe `"Você não tem saldo suficiente para essa transação"` e saldo permanece `R$ 1.000,00` |
| TRANSF-004 | Não permitir transferência para conta inválida ou inexistente | Negativo | Modal exibe `"Conta inválida ou inexistente"` e saldo permanece `R$ 1.000,00` |
| TRANSF-005 | Não permitir transferência com valor igual a zero | Negativo | Modal exibe `"Valor da transferência não pode ser 0 ou negativo"` e saldo permanece `R$ 1.000,00` |
| TRANSF-006 | Não permitir transferência com valor negativo | Negativo | Modal exibe `"Valor da transferência não pode ser 0 ou negativo"` e saldo permanece `R$ 1.000,00` |
| TRANSF-007 | Não permitir transferência para a própria conta de origem | Negativo | Modal exibe `"Nao pode transferir pra mesmo conta"` e saldo permanece `R$ 1.000,00` |
| TRANSF-008 | Encerrar sessão pelo botão Sair diretamente da tela de Transferência | Positivo | Usuário é redirecionado para a tela de login (`/`) |

### Extrato (`extrato.cy.ts`)

| ID | Cenário | Tipo | Resultado esperado |
| --- | --- | --- | --- |
| EXTR-001 | Exibir saldo atualizado, entrada em verde e saída em vermelho com `(-)` na conta origem | Positivo | Saldo exibe `R$ 750,00`, abertura aparece em verde (`R$ 1.000,00`), saída aparece em vermelho (`-R$ 250,00`) e botão Voltar retorna à Home |
| EXTR-002 | Exibir saldo atualizado e transferência recebida em verde na conta destino | Positivo | Saldo exibe `R$ 1.250,00`, transferência recebida aparece em verde (`R$ 250,00`) e botão Sair retorna ao login |

## Comportamentos e bugs conhecidos da aplicação

Por se tratar de uma aplicação voltada para prática de QA, alguns comportamentos divergentes dos requisitos foram documentados nos testes para manter a suíte estável e transparente:

- **Cadastro com campos vazios (`KAN-6`):** campos Email, Senha e Confirmação de senha vazios exibem validação inline `"É campo obrigatório"`.
- **Login com campos vazios (`KAN-10`):** campos vazios exibem validação inline `"É campo obrigatório"` em vez de modal.
- **Ortografia na confirmação de transferência (`KAN-14`):** o modal exibe `"Transferencia realizada com sucesso"` (sem acento).
- **Redirecionamento indevido na transferência para a mesma conta:** ao fechar o modal `"Nao pode transferir pra mesmo conta"`, o BugBank redireciona para `/bank-statement` em vez de manter o usuário em `/transfer`.

## Evidência de execução

A suíte completa possui atualmente **29 testes automatizados** distribuídos em **5 arquivos de especificação**.

Resultado da última execução (`npm run cy:run` — Firefox Headless):

- **29 testes executados**
- **29 testes aprovados**
- **0 testes reprovados**

## Próximos passos

- Adicionar geração de relatório HTML (ex: Mochawesome) publicado como artefato no GitHub Actions.
- Expandir a cobertura de testes conforme novas funcionalidades forem implementadas (Pagamentos e Saque).
- Adicionar novos cenários de borda e validações adicionais de interface.

## Autor

**José Wolf**

[LinkedIn](https://www.linkedin.com/in/jose-wolf/)
