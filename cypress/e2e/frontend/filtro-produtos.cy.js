
import HomePage from '../../support/pages/HomePage';
import LoginPage from '../../support/pages/LoginPage';

import UserFactory from '../../support/factories/UserFactory';
import UserService from '../../support/services/UserService';
import ProductService from '../../support/services/ProductService';

describe('Frontend - Filtro de produtos', () => {
    const homePage = new HomePage();
    const loginPage = new LoginPage();

    let user;
    let userId;

    beforeEach(() => {
        user = UserFactory.create();
        userId = null;

        return UserService.create(user).then(({ body }) => {
            expect(body._id, 'ID do usuário criado').to.exist;

            userId = body._id;

            loginPage.acessar();
            loginPage.realizarLogin(user.email, user.password);
        });
    });

    afterEach(() => {
        if (userId) {
            return UserService.delete(userId);
        }
    });

    it('FE-003 - deve filtrar produtos pelo nome', () => {
        ProductService.list().then(({ body }) => {
            expect(body.produtos, 'lista de produtos retornada pela API')
                .to.be.an('array')
                .and.not.be.empty;

            const product = body.produtos[0];

            homePage.pesquisarProduto(product.nome);

            cy.get('.card-title')
                .should('be.visible')
                .and('contain.text', product.nome);
        });
    });
});
