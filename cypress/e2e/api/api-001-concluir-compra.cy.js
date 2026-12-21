
import UserFactory from '../../support/factories/UserFactory';
import UserService from '../../support/services/UserService';
import ProductService from '../../support/services/ProductService';
import CartFactory from '../../support/factories/CartFactory';
import CartService from '../../support/services/CartService';

describe('API-001 - Concluir compra', () => {
  let userId;
  let token;
  let cartCreated = false;
  let purchaseCompleted = false;

  afterEach(() => {
    if (!userId) return;

    if (cartCreated && !purchaseCompleted) {
      return CartService.cancel(token).then(() => {
        return UserService.delete(userId);
      });
    }

    return UserService.delete(userId);
  });

  it('deve concluir uma compra com sucesso', () => {
    const user = UserFactory.create();

    // CRIAÇÃO DO USUÁRIO
    UserService.create(user).then((userResponse) => {
      expect(userResponse.status).to.eq(201);
      expect(userResponse.body).to.have.property('_id');

      userId = userResponse.body._id;

      // AUTENTICAÇÃO DO USUÁRIO
      return UserService.login(user.email, user.password);
    }).then((loginResponse) => {
      expect(loginResponse.status).to.eq(200);
      expect(loginResponse.body).to.have.property('authorization');

      token = loginResponse.body.authorization;

      // CONSULTA PRODUTO
      return ProductService.list();
    }).then((productsResponse) => {
      expect(productsResponse.status).to.eq(200);

      expect(productsResponse.body)
        .to.have.property('produtos')
        .that.is.an('array')
        .and.is.not.empty;

      // Selecionar o primeiro produto disponível
      const productId = productsResponse.body.produtos[0]._id;
      const cart = CartFactory.create(productId);

      // CRIAÇÃO DE CARRINHO
      return CartService.create(cart, token);
    }).then((cartResponse) => {
      expect(cartResponse.status).to.eq(201);
      expect(cartResponse.body).to.have.property('_id');

      cartCreated = true;

      // VALIDAR QUE A COMPRA É REALIZADA COM SUCESSO
      return CartService.finish(token);
    }).then((finishResponse) => {
      expect(finishResponse.status).to.eq(200);

      expect(finishResponse.body.message)
        .to.eq('Registro excluído com sucesso');

      purchaseCompleted = true;
    });
  });
});
