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

  visitar(): void {
    cy.visit('/');
    this.loginElements.cardLogin().should('be.visible');
  }

  preencherEmail(email: string): void {
    this.loginElements.inputEmail().clear({ force: true });
    if (email) {
      this.loginElements.inputEmail().type(email, { force: true });
    }
  }

  preencherSenha(senha: string): void {
    this.loginElements.inputSenha().clear({ force: true });
    if (senha) {
      this.loginElements.inputSenha().type(senha, { force: true });
    }
  }

  clicarAcessar(): void {
    this.loginElements.btnAcessar().click({ force: true });
  }

  realizarLogin(email: string, senha: string): void {
    this.preencherEmail(email);
    this.preencherSenha(senha);
    this.clicarAcessar();
  }

  abrirFormularioRegistro(): void {
    this.loginElements.btnRegistrar().should('be.visible').click();
  }

  validarTelaLoginVisivel(): void {
    cy.location('pathname').should('eq', '/');
    this.loginElements.btnAcessar().should('be.visible');
    this.loginElements.btnRegistrar().should('be.visible');
  }

  validarErroCampoObrigatorio(quantidadeEsperada: number): void {
    this.validarErrosObrigatorios('.card__login', quantidadeEsperada);
  }

  validarErroNoCampoLogin(nomeCampo: 'email' | 'password'): void {
    this.validarErroNoCampo('.card__login', nomeCampo);
  }
}

export default new LoginPage();
