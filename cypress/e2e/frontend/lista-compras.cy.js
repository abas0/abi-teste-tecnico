
import LoginPage from '../../support/pages/LoginPage';
import HomePage from '../../support/pages/HomePage';
import CarrinhoPage from '../../support/pages/CarrinhoPage';

import UserFactory from '../../support/factories/UserFactory';
import UserService from '../../support/services/UserService';

describe('Frontend - Lista de compras', () => {
    const loginPage = new LoginPage();
    const homePage = new HomePage();
    const carrinhoPage = new CarrinhoPage();

    let user;
    let userId;

    beforeEach(() => {
        user = UserFactory.create();
        userId = null;

        return UserService.create(user).then(({ body }) => {
            expect(body._id, 'Falha ao criar o ID do usuário').to.exist;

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

    it('FE-002 - deve adicionar um produto à lista de compras', () => {
        homePage.adicionarPrimeiroProdutoALista()
            .then((productName) => {
                carrinhoPage.validarProdutoNaLista(productName);
            });
    });
});

