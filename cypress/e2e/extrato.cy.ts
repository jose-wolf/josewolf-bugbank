import loginPage from '../support/pages/LoginPage';
import homePage from '../support/pages/HomePage';
import transferenciaPage from '../support/pages/TransferenciaPage';
import extratoPage from '../support/pages/ExtratoPage';
import type { ContaCriada, MassaUsuarios } from '../support/types';

describe('Extrato Bancário - BugBank', () => {
  let contaOrigem: ContaCriada;
  let contaDestino: ContaCriada;

  beforeEach(() => {
    cy.fixture<MassaUsuarios>('usuarios').then((dados) => {
      cy.criarConta(dados.contaDestino, { comSaldo: true }).then((destino) => {
        contaDestino = destino;
        cy.criarContaELogar(dados.contaOrigem, { comSaldo: true }).then((origem) => {
          contaOrigem = origem;

          // Executa uma transferência de R$ 250,00 para popular o extrato de ambas as contas
          homePage.acessarTransferencia();
          transferenciaPage.realizarTransferencia({
            numero: contaDestino.numero,
            digito: contaDestino.digito,
            valor: 250,
            descricao: 'Aluguel teste',
          });
          transferenciaPage.validarMensagemModal('Transferencia realizada com sucesso');
          transferenciaPage.fecharModal();
          transferenciaPage.clicarVoltar();
        });
      });
    });
  });

  it('deve exibir saldo atualizado, entrada em verde e saída em vermelho com (-) na conta origem', () => {
    homePage.acessarExtrato();
    extratoPage.validarPaginaCarregada();
    extratoPage.validarSaldoDisponivel('R$ 750,00');

    extratoPage.validarTransacao({
      indice: 0,
      tipo: 'Abertura de conta',
      descricao: 'Saldo adicionado ao abrir conta',
      valor: 'R$ 1.000,00',
      tipoCor: 'verde',
    });

    extratoPage.validarTransacao({
      indice: 1,
      tipo: 'Transferência enviada',
      descricao: 'Aluguel teste',
      valor: '-R$ 250,00',
      tipoCor: 'vermelho',
    });

    extratoPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 750,00',
    });
  });

  it('deve exibir saldo atualizado e transferência recebida em verde na conta destino', () => {
    homePage.clicarSair();
    loginPage.realizarLogin(contaDestino.email, contaDestino.senha);
    homePage.validarCarregamentoHome({
      nome: contaDestino.nome,
      contaCompleta: contaDestino.contaCompleta,
      saldo: 'R$ 1.250,00',
    });

    homePage.acessarExtrato();
    extratoPage.validarPaginaCarregada();
    extratoPage.validarSaldoDisponivel('R$ 1.250,00');

    extratoPage.validarTransacao({
      indice: 1,
      tipo: 'Transferência recebida',
      descricao: 'Aluguel teste',
      valor: 'R$ 250,00',
      tipoCor: 'verde',
    });

    // Valida botão Sair diretamente da tela de Extrato
    extratoPage.clicarSair();
    loginPage.validarTelaLoginVisivel();
  });
});
