import loginPage from '../support/pages/LoginPage';
import homePage from '../support/pages/HomePage';
import type { MassaUsuarios } from '../support/types';

describe('Login e Logout - BugBank', () => {
  let usuarios: MassaUsuarios;

  beforeEach(() => {
    cy.fixture<MassaUsuarios>('usuarios').then((dados) => {
      usuarios = dados;
    });
  });

  it('deve realizar login com sucesso para usuário cadastrado e depois fazer logout', () => {
    cy.criarConta(usuarios.contaOrigem, { comSaldo: true }).then((conta) => {
      loginPage.realizarLogin(conta.email, conta.senha);
      homePage.validarCarregamentoHome({
        nome: conta.nome,
        contaCompleta: conta.contaCompleta,
        saldo: 'R$ 1.000,00',
      });

      homePage.clicarSair();
      loginPage.validarTelaLoginVisivel();
    });
  });

  it('não deve permitir login para usuário não cadastrado', () => {
    loginPage.visitar();
    loginPage.realizarLogin(usuarios.usuarioInvalido.email, usuarios.usuarioInvalido.senha);

    loginPage.validarMensagemModal('Usuário ou senha inválido. Tente novamente ou verifique suas informações!');
    loginPage.fecharModal();
    loginPage.validarTelaLoginVisivel();
  });

  it('não deve permitir login com senha incorreta para usuário cadastrado', () => {
    cy.criarConta(usuarios.contaOrigem, { comSaldo: true }).then((conta) => {
      loginPage.realizarLogin(conta.email, 'SenhaErrada999!');

      loginPage.validarMensagemModal('Usuário ou senha inválido. Tente novamente ou verifique suas informações!');
      loginPage.fecharModal();
      loginPage.validarTelaLoginVisivel();
    });
  });

  it('não deve permitir login com ambos os campos vazios', () => {
    // Obs: comportamento atual exibe "É campo obrigatório" nos dois campos (Bug registrado em KAN-10)
    loginPage.visitar();
    loginPage.realizarLogin('', '');

    loginPage.validarErroCampoObrigatorio(2);
    loginPage.validarErroNoCampoLogin('email');
    loginPage.validarErroNoCampoLogin('password');
    loginPage.validarTelaLoginVisivel();
  });

  it('não deve permitir login preenchendo apenas Email ou apenas Senha', () => {
    loginPage.visitar();

    loginPage.realizarLogin(usuarios.contaOrigem.email, '');
    loginPage.validarErroCampoObrigatorio(1);
    loginPage.validarErroNoCampoLogin('password');
    loginPage.validarTelaLoginVisivel();

    loginPage.realizarLogin('', usuarios.contaOrigem.senha);
    loginPage.validarErroCampoObrigatorio(1);
    loginPage.validarErroNoCampoLogin('email');
    loginPage.validarTelaLoginVisivel();
  });
});
