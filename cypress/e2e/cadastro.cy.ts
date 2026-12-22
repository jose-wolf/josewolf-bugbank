import cadastroPage from '../support/pages/CadastroPage';
import loginPage from '../support/pages/LoginPage';
import homePage from '../support/pages/HomePage';
import type { MassaUsuarios } from '../support/types';

describe('Cadastro de Conta - BugBank', () => {
  let usuarios: MassaUsuarios;

  beforeEach(() => {
    cy.fixture<MassaUsuarios>('usuarios').then((dados) => {
      usuarios = dados;
    });
    cadastroPage.abrir();
  });

  it('deve cadastrar uma conta com sucesso sem saldo inicial (R$ 0,00)', () => {
    cadastroPage.cadastrarConta({
      email: usuarios.contaSemSaldo.email,
      nome: usuarios.contaSemSaldo.nome,
      senha: usuarios.contaSemSaldo.senha,
      comSaldo: false,
    });

    cadastroPage.capturarDadosContaCriada().then((conta) => {
      cadastroPage.fecharModal();
      loginPage.realizarLogin(usuarios.contaSemSaldo.email, usuarios.contaSemSaldo.senha);
      homePage.validarCarregamentoHome({
        nome: usuarios.contaSemSaldo.nome,
        contaCompleta: conta.contaCompleta,
        saldo: 'R$ 0,00',
      });
    });
  });

  it('deve cadastrar uma conta com sucesso com saldo inicial de R$ 1.000,00', () => {
    cadastroPage.cadastrarConta({
      email: usuarios.contaOrigem.email,
      nome: usuarios.contaOrigem.nome,
      senha: usuarios.contaOrigem.senha,
      comSaldo: true,
    });

    cadastroPage.capturarDadosContaCriada().then((conta) => {
      cadastroPage.fecharModal();
      loginPage.realizarLogin(usuarios.contaOrigem.email, usuarios.contaOrigem.senha);
      homePage.validarCarregamentoHome({
        nome: usuarios.contaOrigem.nome,
        contaCompleta: conta.contaCompleta,
        saldo: 'R$ 1.000,00',
      });
    });
  });

  it('não deve permitir cadastro com campo Nome vazio', () => {
    cadastroPage.cadastrarConta({
      email: usuarios.contaOrigem.email,
      nome: '',
      senha: usuarios.contaOrigem.senha,
    });

    cadastroPage.validarMensagemModal('Nome não pode ser vazio.');
    cadastroPage.fecharModal();
  });

  it('não deve permitir cadastro com campo Email vazio', () => {
    // Obs: comportamento atual exibe "É campo obrigatório" inline (Bug registrado em KAN-6)
    cadastroPage.cadastrarConta({
      email: '',
      nome: usuarios.contaOrigem.nome,
      senha: usuarios.contaOrigem.senha,
    });

    cadastroPage.validarErroCampoObrigatorio(1);
    cadastroPage.validarErroNoCampoCadastro('email');
  });

  it('não deve permitir cadastro com campo Senha vazio', () => {
    // Obs: comportamento atual exibe "É campo obrigatório" inline (Bug registrado em KAN-6)
    cadastroPage.cadastrarConta({
      email: usuarios.contaOrigem.email,
      nome: usuarios.contaOrigem.nome,
      senha: '',
      confirmacaoSenha: usuarios.contaOrigem.senha,
    });

    cadastroPage.validarErroCampoObrigatorio(1);
    cadastroPage.validarErroNoCampoCadastro('password');
  });

  it('não deve permitir cadastro com campo Confirmação de senha vazio', () => {
    // Obs: comportamento atual exibe "É campo obrigatório" inline (Bug registrado em KAN-6)
    cadastroPage.cadastrarConta({
      email: usuarios.contaOrigem.email,
      nome: usuarios.contaOrigem.nome,
      senha: usuarios.contaOrigem.senha,
      confirmacaoSenha: '',
    });

    cadastroPage.validarErroCampoObrigatorio(1);
    cadastroPage.validarErroNoCampoCadastro('passwordConfirmation');
  });

  it('não deve permitir cadastro com senha e confirmação diferentes', () => {
    cadastroPage.cadastrarConta({
      email: usuarios.contaOrigem.email,
      nome: usuarios.contaOrigem.nome,
      senha: usuarios.contaOrigem.senha,
      confirmacaoSenha: 'OutraSenha999!',
    });

    cadastroPage.validarMensagemModal('As senhas não são iguais.');
    cadastroPage.fecharModal();
  });

  it('deve retornar para a tela de login ao clicar em Voltar ao login', () => {
    cadastroPage.clicarVoltarAoLogin();
    loginPage.validarTelaLoginVisivel();
  });
});
