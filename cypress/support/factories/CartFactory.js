class CartFactory {
// carrinho depende da existencia de um produto para existir, por isso a necessidade do productId
  static create(productId, quantity = 1) {
    return {
      produtos: [
        {
          idProduto: productId,
          quantidade: quantity
        }
      ]
    };
  }
}

export default CartFactory;