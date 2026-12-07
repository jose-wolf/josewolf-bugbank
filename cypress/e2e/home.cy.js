import homePage from '../support/pages/HomePage';
import transferenciaPage from '../support/pages/TransferenciaPage';
import extratoPage from '../support/pages/ExtratoPage';
import loginPage from '../support/pages/LoginPage';

describe('Home e Navegação das Funcionalidades - BugBank', () => {
  beforeEach(() => {
    cy.fixture('usuarios').then((usuarios) => {
      cy.criarContaELogar(usuarios.contaOrigem, { comSaldo: true });
    });
  });

  it('deve exibir todos os menus principais na tela Home', () => {
    homePage.validarMenusVisiveis();
  });

  it('deve exibir modal "Funcionalidade em desenvolvimento" ao clicar em Pagamentos', () => {
    homePage.clicarPagamentos();
    homePage.validarMensagemModal('Funcionalidade em desenvolvimento');
    homePage.fecharModal();
    homePage.validarCarregamentoHome();
  });

  it('deve exibir modal "Funcionalidade em desenvolvimento" ao clicar em Saque', () => {
    homePage.clicarSaque();
    homePage.validarMensagemModal('Funcionalidade em desenvolvimento');
    homePage.fecharModal();
    homePage.validarCarregamentoHome();
  });

  it('deve acessar Transferência e retornar para a Home pelo botão Voltar', () => {
    homePage.acessarTransferencia();
    transferenciaPage.validarPaginaCarregada();

    transferenciaPage.clicarVoltar();
    homePage.validarCarregamentoHome();
  });

  it('deve acessar Extrato e retornar para a Home pelo botão Voltar', () => {
    homePage.acessarExtrato();
    extratoPage.validarPaginaCarregada();

    extratoPage.clicarVoltar();
    homePage.validarCarregamentoHome();
  });

  it('deve encerrar a sessão pelo botão Sair a partir da Home', () => {
    homePage.clicarSair();
    loginPage.validarTelaLoginVisivel();
  });
});
