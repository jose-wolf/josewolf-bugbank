import homePage from '../support/pages/HomePage';
import transferenciaPage from '../support/pages/TransferenciaPage';
import extratoPage from '../support/pages/ExtratoPage';
import loginPage from '../support/pages/LoginPage';
import type { ContaCriada, MassaUsuarios } from '../support/types';

describe('Home e Navegação das Funcionalidades - BugBank', () => {
  let conta: ContaCriada;

  beforeEach(() => {
    cy.fixture<MassaUsuarios>('usuarios').then((usuarios) => {
      cy.criarContaELogar(usuarios.contaOrigem, { comSaldo: true }).then((contaCriada) => {
        conta = contaCriada;
      });
    });
  });

  const validarHomeComSaldo = (): void => {
    homePage.validarCarregamentoHome({
      nome: conta.nome,
      contaCompleta: conta.contaCompleta,
      saldo: 'R$ 1.000,00',
    });
  };

  it('deve exibir todos os menus principais na tela Home', () => {
    homePage.validarMenusVisiveis();
    validarHomeComSaldo();
  });

  it('deve exibir modal "Funcionalidade em desenvolvimento" ao clicar em Pagamentos', () => {
    homePage.clicarPagamentos();
    homePage.validarMensagemModal('Funcionalidade em desenvolvimento');
    homePage.fecharModal();
    validarHomeComSaldo();
  });

  it('deve exibir modal "Funcionalidade em desenvolvimento" ao clicar em Saque', () => {
    homePage.clicarSaque();
    homePage.validarMensagemModal('Funcionalidade em desenvolvimento');
    homePage.fecharModal();
    validarHomeComSaldo();
  });

  it('deve acessar Transferência e retornar para a Home pelo botão Voltar', () => {
    homePage.acessarTransferencia();
    transferenciaPage.validarPaginaCarregada();

    transferenciaPage.clicarVoltar();
    validarHomeComSaldo();
  });

  it('deve acessar Extrato e retornar para a Home pelo botão Voltar', () => {
    homePage.acessarExtrato();
    extratoPage.validarPaginaCarregada();

    extratoPage.clicarVoltar();
    validarHomeComSaldo();
  });

  it('deve encerrar a sessão pelo botão Sair a partir da Home', () => {
    homePage.clicarSair();
    loginPage.validarTelaLoginVisivel();
  });
});
