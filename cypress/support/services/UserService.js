class UserService {
  static create(user) {
  return cy.request({
    method: 'POST',
    url: `${Cypress.expose('apiUrl')}/usuarios`,
    body: user
  });
}

  static login(email, password) {
    return cy.request({
      method: 'POST',
      url: `${Cypress.expose('apiUrl')}/login`,
      body: {
        email,
        password
      }
    });
  }

  static delete(userId) {
    return cy.request({
      method: 'DELETE',
      url: `${Cypress.expose('apiUrl')}/usuarios/${userId}`
    });
  }
}

export default UserService;