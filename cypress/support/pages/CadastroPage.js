class CadastroPage {
  elements = {
    nomeInput: () => cy.get('[data-testid="nome"]'),
    emailInput: () => cy.get('[data-testid="email"]'),
    senhaInput: () => cy.get('[data-testid="password"]'),
    cadastrarButton: () => cy.get('[data-testid="cadastrar"]')
  };

  preencherNome(nome) {
    this.elements.nomeInput().type(nome);
  }

  preencherEmail(email) {
    this.elements.emailInput().type(email);
  }

  preencherSenha(senha) {
    this.elements.senhaInput().type(senha);
  }

  clicarCadastrar() {
    this.elements.cadastrarButton().click();
  }

  preencherFormulario(usuario) {
    this.preencherNome(usuario.nome);
    this.preencherEmail(usuario.email);
    this.preencherSenha(usuario.password);
  }

  cadastrarUsuario(usuario) {
    this.preencherFormulario(usuario);
    this.clicarCadastrar();
  }

  validarMensagemSucesso() {
    cy.contains('Cadastro realizado com sucesso')
      .should('be.visible');
  }
}

export default CadastroPage;