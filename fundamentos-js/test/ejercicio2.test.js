const m = require('script.js');
describe('Ejercicio 02', () => {
  test('generarArray no lanza', () => {
    expect(() => m.generarArray()).not.toThrow();
  });
});
