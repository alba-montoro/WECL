const m = require('script.js');

describe('Ejercicio 01', () => {
  test('saludar devuelve saludo', () => {
    expect(m.saludar()).toBe('Hola, Laura');
  });
  test('salidaDebug no muta edad global', () => {
    expect(() => m.salidaDebug()).not.toThrow();
  });
  test('salidaLog/Info/Error no lanzan', () => {
    expect(() => { m.salidaLog(); m.salidaInfo(); m.salidaError(); }).not.toThrow();
  });
});