const PESO_MINIMO = 1;
const PESO_MAXIMO = 400;
const ESTATURA_MINIMA = 0.3;
const ESTATURA_MAXIMA = 2.75;

function convertirNumero(valor, etiqueta) {
  if (typeof valor === 'string' && valor.trim() === '') {
    throw new TypeError(`${etiqueta} está vacío.`);
  }
  const numero = Number(valor);
  if (!Number.isFinite(numero)) {
    throw new TypeError(`${etiqueta} debe ser numérico.`);
  }
  return numero;
}

export function validarPeso(peso) {
  const numero = convertirNumero(peso, 'El peso');
  if (numero < PESO_MINIMO || numero > PESO_MAXIMO) {
    throw new RangeError(`El peso debe estar entre ${PESO_MINIMO} y ${PESO_MAXIMO} kg.`);
  }
  return numero;
}

export function validarEstatura(estatura) {
  const numero = convertirNumero(estatura, 'La estatura');
  if (numero < ESTATURA_MINIMA || numero > ESTATURA_MAXIMA) {
    throw new RangeError(`La estatura debe estar entre ${ESTATURA_MINIMA} y ${ESTATURA_MAXIMA} m.`);
  }
  return numero;
}

export function calcularIMC(peso, estatura) {
  const pesoValido = validarPeso(peso);
  const estaturaValida = validarEstatura(estatura);
  return pesoValido / (estaturaValida * estaturaValida);
}

export function clasificarIMC(imc) {
  if (!Number.isFinite(imc) || imc <= 0) {
    throw new RangeError('El IMC debe ser un número positivo.');
  }
  if (imc < 18.5) return 'Bajo peso';
  if (imc < 25) return 'Normal';
  if (imc < 30) return 'Sobrepeso';
  if (imc < 35) return 'Obesidad';
  return 'Obesidad severa';
}
