
const SELECTORS = {
    nomeInput: '[data-testid="nome"]',
    emailInput: '[data-testid="email"]',
    senhaInput: '[data-testid="password"]',
    cadastrarButton: '[data-testid="cadastrar"]',
    mensagemSucesso: 'Cadastro realizado com sucesso'
};

class CadastroPage {
    elements = {
        nomeInput: () =>
            cy.get(SELECTORS.nomeInput),

        emailInput: () =>
            cy.get(SELECTORS.emailInput),

        senhaInput: () =>
            cy.get(SELECTORS.senhaInput),

        cadastrarButton: () =>
            cy.get(SELECTORS.cadastrarButton)
    };

    preencherNome(nome) {
        return this.elements.nomeInput().type(nome);
    }

    preencherEmail(email) {
        return this.elements.emailInput().type(email);
    }

    preencherSenha(senha) {
        return this.elements.senhaInput().type(senha);
    }

    clicarCadastrar() {
        return this.elements.cadastrarButton().click();
    }

    preencherFormulario(usuario) {
        return this.preencherNome(usuario.nome)
            .then(() => this.preencherEmail(usuario.email))
            .then(() => this.preencherSenha(usuario.password));
    }

    cadastrarUsuario(usuario) {
        return this.preencherFormulario(usuario)
            .then(() => this.clicarCadastrar());
    }

    validarMensagemSucesso() {
        return cy.contains(SELECTORS.mensagemSucesso)
            .should('be.visible');
    }
}

export default CadastroPage;
