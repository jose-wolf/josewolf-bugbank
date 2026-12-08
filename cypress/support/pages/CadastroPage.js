import BasePage from './BasePage';
import loginPage from './LoginPage';

class CadastroPage extends BasePage {
  cadastroElements = {
    cardRegister: () => cy.get('.card__register'),
    inputEmail: () => cy.get('.card__register input[name="email"]'),
    inputNome: () => cy.get('.card__register input[name="name"]'),
    inputSenha: () => cy.get('.card__register input[name="password"]'),
    inputConfirmacaoSenha: () => cy.get('.card__register input[name="passwordConfirmation"]'),
    toggleSaldo: () => cy.get('#toggleAddBalance'),
    btnCadastrar: () => cy.get('.card__register button[type="submit"]'),
    btnVoltarLogin: () => cy.get('#btnBackButton'),
    errosInline: () => cy.get('.card__register p.input__warging'),
  };

  abrir() {
    loginPage.visitar();
    loginPage.abrirFormularioRegistro();
    this.cadastroElements.cardRegister().should('be.visible');
  }

  preencherFormulario({ email, nome, senha, confirmacaoSenha }) {
    this.cadastroElements.inputEmail().clear({ force: true });
    if (email) {
      this.cadastroElements.inputEmail().type(email, { force: true });
    }

    this.cadastroElements.inputNome().clear({ force: true });
    if (nome) {
      this.cadastroElements.inputNome().type(nome, { force: true });
    }

    this.cadastroElements.inputSenha().clear({ force: true });
    if (senha) {
      this.cadastroElements.inputSenha().type(senha, { force: true });
    }

    this.cadastroElements.inputConfirmacaoSenha().clear({ force: true });
    if (confirmacaoSenha) {
      this.cadastroElements.inputConfirmacaoSenha().type(confirmacaoSenha, { force: true });
    }
  }

  definirCriarComSaldo(comSaldo) {
    this.cadastroElements.toggleSaldo().then(($el) => {
      const target = $el.is('label') ? $el : $el.closest('label');
      const estaAtivo = target.hasClass('hsmFIT');
      if (Boolean(comSaldo) !== estaAtivo) {
        cy.wrap(target).click({ force: true });
      }
    });
  }

  clicarCadastrar() {
    this.cadastroElements.btnCadastrar().click({ force: true });
  }

  clicarVoltarAoLogin() {
    this.cadastroElements.btnVoltarLogin().click({ force: true });
  }

  cadastrarConta({ email, nome, senha, confirmacaoSenha = senha, comSaldo = false }) {
    this.preencherFormulario({ email, nome, senha, confirmacaoSenha });
    this.definirCriarComSaldo(comSaldo);
    this.clicarCadastrar();
  }

  capturarDadosContaCriada() {
    return this.elements.modalText()
      .should('be.visible')
      .invoke('text')
      .then((texto) => {
        const normalizado = texto.replace(/\s+/g, ' ').trim();
        const match = normalizado.match(/^A conta (\d+)-(\d+) foi criada com sucesso$/);
        expect(match, `Mensagem de criação inesperada: "${normalizado}"`).to.not.be.null;
        return {
          numero: match[1],
          digito: match[2],
          contaCompleta: `${match[1]}-${match[2]}`,
          mensagem: normalizado,
        };
      });
  }

  validarErroCampoObrigatorio(quantidadeEsperada = 1) {
    this.validarErrosObrigatorios('.card__register', quantidadeEsperada);
  }

  validarErroNoCampoCadastro(nomeCampo) {
    this.validarErroNoCampo('.card__register', nomeCampo);
  }
}

export default new CadastroPage();
