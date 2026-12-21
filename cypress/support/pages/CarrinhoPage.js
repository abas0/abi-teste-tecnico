
class CarrinhoPage {
  elements = {
    nomeProduto: () =>
      cy.get('[data-testid="shopping-cart-product-name"]')
  };

  validarProdutoNaLista(productName) {
    this.elements.nomeProduto()
      .should('have.text', `Produto:${productName}`);
  }
}

export default CarrinhoPage;
