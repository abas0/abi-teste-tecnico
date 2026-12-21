
class HomePage {
  elements = {
    adicionarNaListaButton: () =>
      cy.get('[data-testid="adicionarNaLista"]'),

    nomeProduto: () =>
      cy.get('.card-title')
  };


    adicionarPrimeiroProdutoALista() {
    return this.elements.adicionarNaListaButton()
        .first()
        .closest('.card')
        .then(($card) => {
        const productName = $card
            .find('.card-title')
            .text()
            .trim();

        return cy.wrap($card)
            .find('[data-testid="adicionarNaLista"]')
            .click()
            .then(() => {
            return productName;
            });
        });
    }

}

export default HomePage;
