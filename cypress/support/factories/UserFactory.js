class UserFactory {
  static create() {
    const uniqueId = `${Date.now()}-${Cypress._.random(100000, 999999)}`;

    return {
      nome: 'Usuario Automacao',
      email: `automacao-${uniqueId}@teste.com`,
      password: 'Teste@123',
      administrador: 'false'
    };
  }
}

export default UserFactory;