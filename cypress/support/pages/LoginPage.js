
const SELECTORS = {
    cadastrarLink: '[data-testid="cadastrar"]',
    emailInput: '[data-testid="email"]',
    senhaInput: '[data-testid="senha"]',
    entrarButton: '[data-testid="entrar"]'
};

class LoginPage {
    elements = {
        cadastrarLink: () =>
            cy.get(SELECTORS.cadastrarLink),

        emailInput: () =>
            cy.get(SELECTORS.emailInput),

        senhaInput: () =>
            cy.get(SELECTORS.senhaInput),

        entrarButton: () =>
            cy.get(SELECTORS.entrarButton)
    };

    acessar() {
        return cy.visit('/login');
    }

    clicarCadastrar() {
        return this.elements.cadastrarLink().click();
    }

    realizarLogin(email, password) {
        return this.elements.emailInput()
            .type(email)
            .then(() => {
                return this.elements.senhaInput()
                    .type(password);
            })
            .then(() => {
                return this.elements.entrarButton().click();
            });
    }
}

export default LoginPage;
