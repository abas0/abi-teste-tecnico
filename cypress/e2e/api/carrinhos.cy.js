
import UserFactory from '../../support/factories/UserFactory';
import UserService from '../../support/services/UserService';
import ProductService from '../../support/services/ProductService';
import CartFactory from '../../support/factories/CartFactory';
import CartService from '../../support/services/CartService';

describe('API - Carrinhos', () => {
  let userId;
  let token;
  let cartCreated;

  beforeEach(() => {
    // garantia que o teste inicia com um estado limpo
    userId = null;
    token = null;
    cartCreated = false;

    const user = UserFactory.create();

    // criar usuário e autenticar
    return UserService.create(user).then((userResponse) => {
      expect(userResponse.status).to.eq(201);

      userId = userResponse.body._id;

      return UserService.login(user.email, user.password);
    }).then((loginResponse) => {
      expect(loginResponse.status).to.eq(200);

      token = loginResponse.body.authorization;
    });
  });

  afterEach(() => {
    if (!userId) return;

    // Cancelar carrinho pendente antes de excluir o usuário
    if (cartCreated) {
      return CartService.cancel(token).then(() => {
        cartCreated = false;

        return UserService.delete(userId);
      });
    }

    return UserService.delete(userId);
  });

  // Localizar um produto com estoque disponível
  function getAvailableProduct() {
    return ProductService.list().then((productsResponse) => {
      expect(productsResponse.status).to.eq(200);

      expect(productsResponse.body)
        .to.have.property('produtos')
        .that.is.an('array')
        .and.is.not.empty;

      const product = productsResponse.body.produtos.find(
        (item) => item.quantidade > 0
      );

      expect(product, 'nenhum produto com estoque disponível foi encontrado').to.exist;

      return product;
    });
  }

  // Criar carrinho para o usuário autenticado
  function createCart(productId) {
    const cart = CartFactory.create(productId);

    return CartService.create(cart, token).then((cartResponse) => {
      expect(cartResponse.status).to.eq(201);
      expect(cartResponse.body).to.have.property('_id');

      cartCreated = true;

      return cartResponse;
    });
  }

  it('API-001 - deve concluir uma compra com sucesso', () => {
    return getAvailableProduct()
      .then((product) => {
        return createCart(product._id);
      })
      .then(() => {
        return CartService.finish(token);
      })
      .then((finishResponse) => {
        expect(finishResponse.status).to.eq(200);

        // A compra foi concluída: não precisamos cancelar o carrinho.
        cartCreated = false;

        expect(finishResponse.body.message)
          .to.eq('Registro excluído com sucesso');
      });
  });

  it('API-002 - deve cancelar uma compra e restaurar o estoque', () => {
    let productId;
    let initialStock;

    return getAvailableProduct()
      .then((product) => {
        productId = product._id;
        initialStock = product.quantidade;

        return createCart(productId);
      })
      .then(() => {
        return CartService.cancel(token);
      })
      .then((cancelResponse) => {
        expect(cancelResponse.status).to.eq(200);

        // O carrinho já foi cancelado.
        cartCreated = false;

        expect(cancelResponse.body)
          .to.have.property('message')
          .that.is.a('string')
          .and.is.not.empty;

        // Consultar o estoque após o cancelamento
        return ProductService.list();
      })
      .then((productsResponse) => {
        expect(productsResponse.status).to.eq(200);

        const product = productsResponse.body.produtos.find(
          (item) => item._id === productId
        );

        expect(product, 'produto não encontrado após o cancelamento da compra').to.exist;

        expect(product.quantidade)
          .to.eq(initialStock);
      });
  });
});
