import loginPage from '../support/pages/LoginPage';
import homePage from '../support/pages/HomePage';
import transferenciaPage from '../support/pages/TransferenciaPage';
import extratoPage from '../support/pages/ExtratoPage';
import type { ContaCriada, MassaUsuarios } from '../support/types';

describe('Transferência entre Contas - BugBank', () => {
  let contaOrigem: ContaCriada;
  let contaDestino: ContaCriada;
  let usuarios: MassaUsuarios;

  beforeEach(() => {
    cy.fixture<MassaUsuarios>('usuarios').then((dados) => {
      usuarios = dados;
      cy.criarConta(dados.contaDestino, { comSaldo: true }).then((destino) => {
        contaDestino = destino;
        cy.criarContaELogar(dados.contaOrigem, { comSaldo: true }).then((origem) => {
          contaOrigem = origem;
          homePage.acessarTransferencia();
          transferenciaPage.validarPaginaCarregada();
        });
      });
    });
  });

  it('deve realizar transferência válida, debitar origem e creditar destino', () => {
    transferenciaPage.realizarTransferencia({
      numero: contaDestino.numero,
      digito: contaDestino.digito,
      valor: 200,
      descricao: 'Pagamento de teste E2E',
    });

    transferenciaPage.validarMensagemModal('Transferencia realizada com sucesso');
    transferenciaPage.fecharModal();

    // Valida botão Voltar e novo saldo na conta origem
    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 800,00',
    });

    // Faz logout e valida o valor creditado na conta destino
    homePage.clicarSair();
    loginPage.validarTelaLoginVisivel();

    loginPage.realizarLogin(contaDestino.email, contaDestino.senha);
    homePage.validarCarregamentoHome({
      nome: contaDestino.nome,
      contaCompleta: contaDestino.contaCompleta,
      saldo: 'R$ 1.200,00',
    });
  });

  it('deve permitir transferência com valor exatamente igual ao saldo disponível (valor limite)', () => {
    transferenciaPage.realizarTransferencia({
      numero: contaDestino.numero,
      digito: contaDestino.digito,
      valor: 1000,
      descricao: 'Transferência total do saldo',
    });

    transferenciaPage.validarMensagemModal('Transferencia realizada com sucesso');
    transferenciaPage.fecharModal();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 0,00',
    });
  });

  it('não deve permitir transferência com valor maior que o saldo disponível', () => {
    transferenciaPage.realizarTransferencia({
      numero: contaDestino.numero,
      digito: contaDestino.digito,
      valor: 1500,
      descricao: 'Saldo insuficiente',
    });

    transferenciaPage.validarMensagemModal('Você não tem saldo suficiente para essa transação');
    transferenciaPage.fecharModal();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 1.000,00',
    });
  });

  it('não deve permitir transferência para conta inválida ou inexistente', () => {
    transferenciaPage.realizarTransferencia({
      numero: usuarios.contaInexistente.numero,
      digito: usuarios.contaInexistente.digito,
      valor: 100,
      descricao: 'Conta inexistente',
    });

    transferenciaPage.validarMensagemModal('Conta inválida ou inexistente');
    transferenciaPage.fecharModal();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 1.000,00',
    });
  });

  it('não deve permitir transferência com valor igual a zero', () => {
    transferenciaPage.realizarTransferencia({
      numero: contaDestino.numero,
      digito: contaDestino.digito,
      valor: 0,
      descricao: 'Valor zero',
    });

    transferenciaPage.validarMensagemModal('Valor da transferência não pode ser 0 ou negativo');
    transferenciaPage.fecharModal();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 1.000,00',
    });
  });

  it('não deve permitir transferência com valor negativo', () => {
    transferenciaPage.realizarTransferencia({
      numero: contaDestino.numero,
      digito: contaDestino.digito,
      valor: -100,
      descricao: 'Valor negativo',
    });

    transferenciaPage.validarMensagemModal('Valor da transferência não pode ser 0 ou negativo');
    transferenciaPage.fecharModal();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 1.000,00',
    });
  });

  it('não deve permitir transferência para a própria conta de origem', () => {
    transferenciaPage.realizarTransferencia({
      numero: contaOrigem.numero,
      digito: contaOrigem.digito,
      valor: 50,
      descricao: 'Mesma conta',
    });

    transferenciaPage.validarMensagemModal('Nao pode transferir pra mesmo conta');
    transferenciaPage.fecharModal();

    // Bug conhecido no BugBank: neste erro específico, fechar o modal redireciona para /bank-statement
    extratoPage.validarPaginaCarregada();
    extratoPage.validarSaldoDisponivel('R$ 1.000,00');

    extratoPage.clicarVoltar();
    transferenciaPage.validarPaginaCarregada();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome({
      nome: contaOrigem.nome,
      contaCompleta: contaOrigem.contaCompleta,
      saldo: 'R$ 1.000,00',
    });
  });

  it('deve encerrar sessão pelo botão Sair diretamente da tela de Transferência', () => {
    transferenciaPage.clicarSair();
    loginPage.validarTelaLoginVisivel();
  });
});
