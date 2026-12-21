import CadastroPage from '../../support/pages/CadastroPage';
import LoginPage from '../../support/pages/LoginPage';
import UserFactory from '../../support/factories/UserFactory';
import UserService from '../../support/services/UserService';

describe('Frontend - Cadastro de usuário', () => {
    const loginPage = new LoginPage();
    const cadastroPage = new CadastroPage();
    let user;

    beforeEach(() => {
        user = UserFactory.create();
    });

    it('FE-001 - deve cadastrar um usuário com sucesso', () => {
        loginPage.acessar();

        loginPage.clicarCadastrar();

        cadastroPage.cadastrarUsuario(user);

        cadastroPage.validarMensagemSucesso();

        cy.url().should('eq', 'https://front.serverest.dev/home');
    });
});