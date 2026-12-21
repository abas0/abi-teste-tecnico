
class HomePage {
    elements = {
    adicionarNaListaButton: () =>
        cy.get('[data-testid="adicionarNaLista"]'),

    nomeProduto: () =>
        cy.get('.card-title'),

    pesquisarInput: () =>
        cy.get('[data-testid="pesquisar"]'),

    pesquisarButton: () =>
        cy.get('[data-testid="botaoPesquisar"]')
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

    pesquisarProduto(productName) {
        this.elements.pesquisarInput().clear().type(productName);
        this.elements.pesquisarButton().click();
    }

}

export default HomePage;
