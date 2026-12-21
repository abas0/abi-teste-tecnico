
const SELECTORS = {
    adicionarNaLista: '[data-testid="adicionarNaLista"]',
    nomeProduto: '.card-title',
    pesquisarInput: '[data-testid="pesquisar"]',
    pesquisarButton: '[data-testid="botaoPesquisar"]'
};

class HomePage {
    elements = {
        adicionarNaListaButton: () =>
            cy.get(SELECTORS.adicionarNaLista),

        nomeProduto: () =>
            cy.get(SELECTORS.nomeProduto),

        pesquisarInput: () =>
            cy.get(SELECTORS.pesquisarInput),

        pesquisarButton: () =>
            cy.get(SELECTORS.pesquisarButton)
    };

    adicionarPrimeiroProdutoALista() {
        return this.elements.adicionarNaListaButton()
            .first()
            .closest('.card')
            .then(($card) => {
                const productName = $card
                    .find(SELECTORS.nomeProduto)
                    .text()
                    .trim();

                return cy.wrap($card)
                    .find(SELECTORS.adicionarNaLista)
                    .click()
                    .then(() => productName);
            });
    }

    pesquisarProduto(productName) {
        return this.elements.pesquisarInput()
            .clear()
            .type(productName)
            .then(() => this.elements.pesquisarButton().click());
    }
}

export default HomePage;
