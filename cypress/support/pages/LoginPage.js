
class LoginPage {
  elements = {
    cadastrarLink: () =>
      cy.get('[data-testid="cadastrar"]'),

    emailInput: () =>
      cy.get('[data-testid="email"]'),

    senhaInput: () =>
      cy.get('[data-testid="senha"]'),

    entrarButton: () =>
      cy.get('[data-testid="entrar"]')
  };

  acessar() {
    cy.visit('/login');
  }

  clicarCadastrar() {
    this.elements.cadastrarLink().click();
  }

  realizarLogin(email, password) {
    this.elements.emailInput().type(email);
    this.elements.senhaInput().type(password);
    this.elements.entrarButton().click();
  }
}

export default LoginPage;
