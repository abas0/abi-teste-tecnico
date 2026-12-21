class LoginPage {
  elements = {
    cadastrarLink: () => cy.get('[data-testid="cadastrar"]')
  };

  acessar() {
    cy.visit('/login');
  }

  clicarCadastrar() {
    this.elements.cadastrarLink().click();
  }
}

export default LoginPage;