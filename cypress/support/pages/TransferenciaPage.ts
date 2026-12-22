import BasePage from './BasePage';
import type { DadosTransferencia } from '../types';

class TransferenciaPage extends BasePage {
  transferElements = {
    inputNumeroConta: () => cy.get('input[name="accountNumber"]'),
    inputDigito: () => cy.get('input[name="digit"]'),
    inputValor: () => cy.get('input[name="transferValue"]'),
    inputDescricao: () => cy.get('input[name="description"]'),
    btnTransferirAgora: () => cy.get('button[type="submit"]'),
  };

  validarPaginaCarregada(): void {
    cy.url().should('include', '/transfer');
    this.transferElements.btnTransferirAgora().should('be.visible');
  }

  preencherTransferencia({ numero, digito, valor, descricao }: DadosTransferencia): void {
    this.transferElements.inputNumeroConta().clear();
    if (numero !== undefined && numero !== '') {
      this.transferElements.inputNumeroConta().type(String(numero));
    }

    this.transferElements.inputDigito().clear();
    if (digito !== undefined && digito !== '') {
      this.transferElements.inputDigito().type(String(digito));
    }

    this.transferElements.inputValor().clear();
    if (valor !== undefined && valor !== '') {
      this.transferElements.inputValor().type(String(valor));
    }

    this.transferElements.inputDescricao().clear();
    if (descricao !== undefined && descricao !== '') {
      this.transferElements.inputDescricao().type(descricao);
    }
  }

  clicarTransferirAgora(): void {
    this.transferElements.btnTransferirAgora().click();
  }

  realizarTransferencia(dados: DadosTransferencia): void {
    this.preencherTransferencia(dados);
    this.clicarTransferirAgora();
  }
}

export default new TransferenciaPage();
