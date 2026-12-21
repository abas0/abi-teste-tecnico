
const SELECTORS = {
    nomeProduto: '[data-testid="shopping-cart-product-name"]'
};

class CarrinhoPage {
    elements = {
        nomeProduto: () =>
            cy.get(SELECTORS.nomeProduto)
    };

    validarProdutoNaLista(productName) {
        return this.elements.nomeProduto()
            .should('have.text', `Produto:${productName}`);
    }
}

export default CarrinhoPage;
