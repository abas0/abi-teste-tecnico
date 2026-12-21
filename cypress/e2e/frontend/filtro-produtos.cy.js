import HomePage from '../../support/pages/HomePage';
import ProductService from '../../support/services/ProductService';

describe('Frontend - Filtro de produtos', () => {
  const homePage = new HomePage();

  it('FE-003 - deve filtrar produtos pelo nome', () => {
    ProductService.list().then(({ body }) => {
      const product = body.produtos[0];

      expect(product, 'produto cadastrado para pesquisa').to.exist;

      homePage.pesquisarProduto(product.nome);

      cy.get('.card-title')
        .should('be.visible')
        .and('contain.text', product.nome);
    });
  });
});