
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
  function createCart(productId, quantity = 1) {
    const cart = CartFactory.create(productId, quantity);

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

  it('API-003 - deve buscar um carrinho pelo ID', () => {
  let productId;

  const expectedQuantity = 2;

  return getAvailableProduct()
    .then((product) => {
        productId = product._id;

        return createCart(productId, expectedQuantity);
    })
    .then((cartResponse) => {
        const cartId = cartResponse.body._id;

        return CartService.getById(cartId).then((getResponse) => {
            expect(getResponse.status).to.eq(200);

            expect(getResponse.body._id).to.eq(cartId);

            expect(getResponse.body.produtos)
            .to.be.an('array')
            .and.not.be.empty;

            expect(getResponse.body.produtos[0].idProduto)
            .to.eq(productId);

            expect(getResponse.body.produtos[0].quantidade)
            .to.eq(expectedQuantity);
            });
        });
    });
});
