class ProductService {
  static list() {
    return cy.request({
      method: 'GET',
      url: `${Cypress.expose('apiUrl')}/produtos`
    });
  }
}

export default ProductService;