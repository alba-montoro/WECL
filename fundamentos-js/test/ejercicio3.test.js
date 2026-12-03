const m = require('script.js');
describe('Ejercicio 03', () => {
  test('mostrarConLog/Table no lanzan', () => {
    expect(() => { m.mostrarConLog(); m.mostrarConTable(); }).not.toThrow();
  });
});