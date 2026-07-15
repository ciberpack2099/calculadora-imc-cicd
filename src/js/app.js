import { calcularIMC, clasificarIMC } from './imc.js';

const formulario = document.querySelector('#formulario-imc');
const botonLimpiar = document.querySelector('#boton-limpiar');
const resultado = document.querySelector('#resultado');
const imcSalida = document.querySelector('#imc');
const clasificacionSalida = document.querySelector('#clasificacion');
const mensajeError = document.querySelector('#mensaje-error');

const campoPeso = document.querySelector('#peso');
const campoEstatura = document.querySelector('#estatura');

function ocultarMensajes() {
  resultado.hidden = true;
  mensajeError.hidden = true;
  mensajeError.textContent = '';
}

formulario.addEventListener('submit', (evento) => {
  evento.preventDefault();
  ocultarMensajes();
  try {
    const imc = calcularIMC(campoPeso.value, campoEstatura.value);
    const clasificacion = clasificarIMC(imc);
    imcSalida.textContent = `IMC: ${imc.toFixed(2)}`;
    clasificacionSalida.textContent = `Clasificación: ${clasificacion}`;
    resultado.hidden = false;
  } catch (error) {
    mensajeError.textContent = error instanceof Error
      ? error.message
      : 'Ocurrió un error inesperado.';
    mensajeError.hidden = false;
  }
});

botonLimpiar.addEventListener('click', () => {
  formulario.reset();
  ocultarMensajes();
  campoPeso.focus();
});
