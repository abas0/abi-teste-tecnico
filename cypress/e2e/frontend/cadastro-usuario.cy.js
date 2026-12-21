import CadastroPage from '../../support/pages/CadastroPage';
import LoginPage from '../../support/pages/LoginPage';
import UserFactory from '../../support/factories/UserFactory';
import UserService from '../../support/services/UserService';

describe('Frontend - Cadastro de usuário', () => {
  const loginPage = new LoginPage();
  const cadastroPage = new CadastroPage();

  let user;
  let userId;

  beforeEach(() => {
    user = UserFactory.create();
    userId = null;
  });

  afterEach(() => {
    if (userId) {
      return UserService.delete(userId);
    }
  });

  it('FE-001 - deve cadastrar um usuário com sucesso', () => {
    loginPage.acessar();
    loginPage.clicarCadastrar();

    cy.intercept('POST', '**/usuarios').as('cadastroUsuario');

    cadastroPage.cadastrarUsuario(user);

    cy.wait('@cadastroUsuario').then(({ response }) => {
      expect(response.statusCode).to.eq(201);
      expect(response.body._id).to.exist;
      userId = response.body._id;
    });

    cadastroPage.validarMensagemSucesso();

    cy.url().should('eq', `${Cypress.config('baseUrl')}/home`);
  });
});