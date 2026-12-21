class CartService {
  static create(cart, token) {
    return cy.request({
      method: 'POST',
      url: `${Cypress.expose('apiUrl')}/carrinhos`,
      headers: {
        Authorization: token
      },
      body: cart
    });
  }

  static getById(cartId) {
    return cy.request({
      method: 'GET',
      url: `${Cypress.expose('apiUrl')}/carrinhos/${cartId}`
    });
  }

  static cancel(token) {
    return cy.request({
        method: 'DELETE',
        url: `${Cypress.expose('apiUrl')}/carrinhos/cancelar-compra`,
        headers: {
            Authorization: token
            }
        });
    }

    static finish(token) {
        return cy.request({
            method: 'DELETE',
            url: `${Cypress.expose('apiUrl')}/carrinhos/concluir-compra`,
            headers: {
            Authorization: token
            }
        });
    }
}

export default CartService;