class BasePage {
  elements = {
    modalText: () => cy.get('#modalText'),
    btnCloseModal: () => cy.get('#btnCloseModal'),
    btnBack: () => cy.get('#btnBack'),
    btnExit: () => cy.get('#btnExit'),
  };

  validarMensagemModal(textoEsperado: string, { exato = true }: { exato?: boolean } = {}): void {
    this.elements.modalText()
      .should('be.visible')
      .invoke('text')
      .then((texto: string) => {
        const normalizado = texto.replace(/\s+/g, ' ').trim();
        if (exato) {
          expect(normalizado).to.eq(textoEsperado);
        } else {
          expect(normalizado).to.include(textoEsperado);
        }
      });
  }

  fecharModal(): void {
    this.elements.btnCloseModal().should('be.visible').click({ force: true });
    this.elements.modalText().should('not.exist');
  }

  clicarVoltar(): void {
    this.elements.btnBack().should('be.visible').click();
  }

  clicarSair(): void {
    this.elements.btnExit().should('be.visible').click();
  }

  validarErrosObrigatorios(containerSelector: string, quantidadeEsperada: number): void {
    cy.get(`${containerSelector} p.input__warging`)
      .filter(':visible')
      .should('have.length', quantidadeEsperada)
      .each(($el) => {
        cy.wrap($el).should('have.text', 'É campo obrigatório');
      });
  }

  validarErroNoCampo(containerSelector: string, nomeCampo: string): void {
    cy.get(`${containerSelector} input[name="${nomeCampo}"]`)
      .parent()
      .find('p.input__warging')
      .should('be.visible')
      .and('have.text', 'É campo obrigatório');
  }
}

export default BasePage;
