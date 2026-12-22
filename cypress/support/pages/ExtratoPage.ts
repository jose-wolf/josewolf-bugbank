import BasePage from './BasePage';
import type { DadosTransacaoExtrato } from '../types';

class ExtratoPage extends BasePage {
  extratoElements = {
    saldoDisponivel: () => cy.get('#textBalanceAvailable'),
    transacoes: () => cy.get('[class*="bank-statement__Transaction-"]'),
  };

  validarPaginaCarregada(): void {
    cy.url().should('include', '/bank-statement');
    this.extratoElements.saldoDisponivel().should('be.visible');
  }

  validarSaldoDisponivel(saldoEsperado: string): void {
    this.extratoElements.saldoDisponivel()
      .invoke('text')
      .then((texto: string) => {
        expect(texto.replace(/\u00a0/g, ' ').trim()).to.eq(saldoEsperado);
      });
  }

  validarTransacao({ indice, tipo, descricao, valor, tipoCor }: DadosTransacaoExtrato): void {
    this.extratoElements.transacoes().eq(indice).should('be.visible').within(() => {
      cy.get('#textDateTransaction').invoke('text').should('match', /^\d{2}\/\d{2}\/\d{4}$/);

      if (tipo) {
        cy.get('#textTypeTransaction').should('have.text', tipo);
      }
      if (descricao) {
        cy.get('#textDescription').should('have.text', descricao);
      }
      if (valor) {
        cy.get('#textTransferValue')
          .invoke('text')
          .then((texto: string) => {
            expect(texto.replace(/\u00a0/g, ' ').trim()).to.eq(valor);
          });
      }
      if (tipoCor === 'verde') {
        cy.get('#textTransferValue').should('have.css', 'color', 'rgb(0, 128, 0)');
      } else if (tipoCor === 'vermelho') {
        cy.get('#textTransferValue').should('have.css', 'color', 'rgb(255, 0, 0)');
      }
    });
  }
}

export default new ExtratoPage();
