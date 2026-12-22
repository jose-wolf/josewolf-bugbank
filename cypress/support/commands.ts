import cadastroPage from './pages/CadastroPage';
import loginPage from './pages/LoginPage';
import homePage from './pages/HomePage';
import type { ContaCriada, OpcoesCriarConta, Usuario } from './types';

declare global {
  namespace Cypress {
    interface Chainable {
      criarConta(usuario: Usuario, opcoes?: OpcoesCriarConta): Chainable<ContaCriada>;
      criarContaELogar(usuario: Usuario, opcoes?: OpcoesCriarConta): Chainable<ContaCriada>;
    }
  }
}

// Cadastra uma conta na tela de Registro, fecha o modal e retorna { ...usuario, numero, digito, contaCompleta, mensagem }
Cypress.Commands.add('criarConta', (usuario: Usuario, { comSaldo = true }: OpcoesCriarConta = {}) => {
  cadastroPage.abrir();
  cadastroPage.cadastrarConta({
    email: usuario.email,
    nome: usuario.nome,
    senha: usuario.senha,
    comSaldo,
  });

  return cadastroPage.capturarDadosContaCriada().then((dadosConta) => {
    cadastroPage.fecharModal();
    return cy.wrap<ContaCriada>({ ...usuario, ...dadosConta });
  });
});

// Cria uma conta e já realiza login validando a entrada na /home
Cypress.Commands.add('criarContaELogar', (usuario: Usuario, { comSaldo = true }: OpcoesCriarConta = {}) => {
  return cy.criarConta(usuario, { comSaldo }).then((conta) => {
    loginPage.realizarLogin(conta.email, conta.senha);
    const saldoEsperado = comSaldo ? 'R$ 1.000,00' : 'R$ 0,00';
    homePage.validarCarregamentoHome({
      nome: conta.nome,
      contaCompleta: conta.contaCompleta,
      saldo: saldoEsperado,
    });
    return cy.wrap<ContaCriada>(conta);
  });
});
