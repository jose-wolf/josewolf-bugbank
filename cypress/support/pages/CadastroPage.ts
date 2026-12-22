import BasePage from './BasePage';
import loginPage from './LoginPage';
import type {
  DadosCadastro,
  DadosContaCriada,
  DadosFormularioCadastro,
} from '../types';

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

  abrir(): void {
    loginPage.visitar();
    loginPage.abrirFormularioRegistro();
    this.cadastroElements.cardRegister().should('be.visible');
  }

  preencherFormulario({ email, nome, senha, confirmacaoSenha }: DadosFormularioCadastro): void {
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

  definirCriarComSaldo(comSaldo: boolean): void {
    this.cadastroElements.toggleSaldo().then(($el) => {
      const target = $el.is('label') ? $el : $el.closest('label');
      const estaAtivo = target.hasClass('hsmFIT');
      if (Boolean(comSaldo) !== estaAtivo) {
        cy.wrap(target).click({ force: true });
      }
    });
  }

  clicarCadastrar(): void {
    this.cadastroElements.btnCadastrar().click({ force: true });
  }

  clicarVoltarAoLogin(): void {
    this.cadastroElements.btnVoltarLogin().click({ force: true });
  }

  cadastrarConta({ email, nome, senha, confirmacaoSenha = senha, comSaldo = false }: DadosCadastro): void {
    this.preencherFormulario({ email, nome, senha, confirmacaoSenha });
    this.definirCriarComSaldo(comSaldo);
    this.clicarCadastrar();
  }

  capturarDadosContaCriada(): Cypress.Chainable<DadosContaCriada> {
    return this.elements.modalText()
      .should('be.visible')
      .invoke('text')
      .then((texto: string) => {
        const normalizado = texto.replace(/\s+/g, ' ').trim();
        const match = normalizado.match(/^A conta (\d+)-(\d+) foi criada com sucesso$/);
        expect(match, `Mensagem de criação inesperada: "${normalizado}"`).to.not.be.null;
        if (!match) {
          throw new Error(`Mensagem de criação inesperada: "${normalizado}"`);
        }
        return {
          numero: match[1],
          digito: match[2],
          contaCompleta: `${match[1]}-${match[2]}`,
          mensagem: normalizado,
        };
      });
  }

  validarErroCampoObrigatorio(quantidadeEsperada = 1): void {
    this.validarErrosObrigatorios('.card__register', quantidadeEsperada);
  }

  validarErroNoCampoCadastro(nomeCampo: 'email' | 'name' | 'password' | 'passwordConfirmation'): void {
    this.validarErroNoCampo('.card__register', nomeCampo);
  }
}

export default new CadastroPage();
