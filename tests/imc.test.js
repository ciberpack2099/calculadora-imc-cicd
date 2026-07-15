import test from 'node:test';
import assert from 'node:assert/strict';
import { calcularIMC, clasificarIMC, validarPeso, validarEstatura } from '../src/js/imc.js';

test('calcula el IMC correctamente', () => {
  assert.equal(Math.round(calcularIMC(70, 1.75) * 100) / 100, 22.86);
});

test('valida un peso dentro de rango', () => {
  assert.equal(validarPeso(65), 65);
});

test('rechaza un peso no numérico', () => {
  assert.throws(() => validarPeso('abc'), TypeError);
});

test('rechaza un peso fuera de rango', () => {
  assert.throws(() => validarPeso(500), RangeError);
});

test('rechaza una estatura fuera de rango', () => {
  assert.throws(() => validarEstatura(3.5), RangeError);
});

test('clasifica como Bajo peso un IMC menor a 18.5', () => {
  assert.equal(clasificarIMC(17.9), 'Bajo peso');
});

test('clasifica exactamente 18.5 como Normal', () => {
  assert.equal(clasificarIMC(18.5), 'Normal');
});

test('clasifica como Normal un IMC entre 18.5 y menos de 25', () => {
  assert.equal(clasificarIMC(22), 'Normal');
});

test('clasifica exactamente 25 como Sobrepeso', () => {
  assert.equal(clasificarIMC(25), 'Sobrepeso');
});

test('clasifica como Sobrepeso un IMC entre 25 y menos de 30', () => {
  assert.equal(clasificarIMC(27.4), 'Sobrepeso');
});

test('clasifica exactamente 30 como Obesidad', () => {
  assert.equal(clasificarIMC(30), 'Obesidad');
});

test('clasifica como Obesidad un IMC mayor o igual a 30', () => {
  assert.equal(clasificarIMC(33.1), 'Obesidad');
});

test('rechaza un IMC no positivo', () => {
  assert.throws(() => clasificarIMC(0), RangeError);
});
