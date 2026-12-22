import BasePage from './BasePage';
import type { DadosHomeEsperados } from '../types';

class HomePage extends BasePage {
  homeElements = {
    textName: () => cy.get('#textName'),
    textAccountNumber: () => cy.get('#textAccountNumber'),
    textBalance: () => cy.get('#textBalance'),
    btnTransferencia: () => cy.get('#btn-TRANSFERÊNCIA'),
    btnPagamentos: () => cy.get('#btn-PAGAMENTOS'),
    btnExtrato: () => cy.get('#btn-EXTRATO'),
    btnSaque: () => cy.get('#btn-SAQUE'),
  };

  validarCarregamentoHome({ nome, contaCompleta, saldo }: DadosHomeEsperados = {}): void {
    cy.url().should('include', '/home');
    this.homeElements.textName().should('be.visible');
    if (nome) {
      this.homeElements.textName().should('have.text', `Olá ${nome},`);
    }
    if (contaCompleta) {
      this.homeElements.textAccountNumber().should('have.text', `Conta digital: ${contaCompleta}`);
    }
    if (saldo) {
      this.homeElements.textBalance()
        .invoke('text')
        .then((texto: string) => {
          expect(texto.replace(/\u00a0/g, ' ').trim()).to.eq(`Saldo em conta ${saldo}`);
        });
    }
  }

  validarMenusVisiveis(): void {
    this.homeElements.btnTransferencia().should('be.visible');
    this.homeElements.btnPagamentos().should('be.visible');
    this.homeElements.btnExtrato().should('be.visible');
    this.homeElements.btnSaque().should('be.visible');
    this.elements.btnExit().should('be.visible');
  }

  acessarTransferencia(): void {
    this.homeElements.btnTransferencia().click();
    cy.url().should('include', '/transfer');
  }

  acessarExtrato(): void {
    this.homeElements.btnExtrato().click();
    cy.url().should('include', '/bank-statement');
  }

  clicarPagamentos(): void {
    this.homeElements.btnPagamentos().click();
  }

  clicarSaque(): void {
    this.homeElements.btnSaque().click();
  }
}

export default new HomePage();
