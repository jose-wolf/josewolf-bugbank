class BasePage {
  elements = {
    modalText: () => cy.get('#modalText'),
    btnCloseModal: () => cy.get('#btnCloseModal'),
    btnBack: () => cy.get('#btnBack'),
    btnExit: () => cy.get('#btnExit'),
  };

  validarMensagemModal(textoEsperado) {
    this.elements.modalText()
      .should('be.visible')
      .and('contain.text', textoEsperado);
  }

  fecharModal() {
    this.elements.btnCloseModal().should('be.visible').click({ force: true });
    this.elements.modalText().should('not.exist');
  }

  clicarVoltar() {
    this.elements.btnBack().should('be.visible').click();
  }

  clicarSair() {
    this.elements.btnExit().should('be.visible').click();
  }
}

export default BasePage;
