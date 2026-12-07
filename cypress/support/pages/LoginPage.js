import BasePage from './BasePage';

class LoginPage extends BasePage {
  loginElements = {
    cardLogin: () => cy.get('.card__login'),
    inputEmail: () => cy.get('.card__login input[name="email"]'),
    inputSenha: () => cy.get('.card__login input[name="password"]'),
    btnAcessar: () => cy.contains('.card__login button[type="submit"]', 'Acessar'),
    btnRegistrar: () => cy.contains('.card__login button', 'Registrar'),
    errosInline: () => cy.get('.card__login p.input__warging'),
  };

  visitar() {
    cy.visit('/');
    this.loginElements.cardLogin().should('be.visible');
  }

  preencherEmail(email) {
    this.loginElements.inputEmail().clear({ force: true });
    if (email) {
      this.loginElements.inputEmail().type(email, { force: true });
    }
  }

  preencherSenha(senha) {
    this.loginElements.inputSenha().clear({ force: true });
    if (senha) {
      this.loginElements.inputSenha().type(senha, { force: true });
    }
  }

  clicarAcessar() {
    this.loginElements.btnAcessar().click({ force: true });
  }

  realizarLogin(email, senha) {
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarAcessar();
  }

  abrirFormularioRegistro() {
    this.loginElements.btnRegistrar().should('be.visible').click();
  }

  validarTelaLoginVisivel() {
    cy.location('pathname').should('eq', '/');
    this.loginElements.btnAcessar().should('be.visible');
    this.loginElements.btnRegistrar().should('be.visible');
  }

  validarErroCampoObrigatorio(quantidadeEsperada) {
    this.loginElements.errosInline()
      .filter(':visible')
      .should('have.length', quantidadeEsperada)
      .each(($el) => {
        cy.wrap($el).should('have.text', 'É campo obrigatório');
      });
  }
}

export default new LoginPage();
