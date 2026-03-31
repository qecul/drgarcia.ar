/**
 * Dr. Garcia Galvan - Sistema de Precios 2026
 *
 * Los precios se calculan en base al valor del dolar blue
 * y porcentajes sobre la consulta base.
 */

'use strict';

const CONFIG_PRECIOS = {
  valorDolarBlue: 1300,
  precioConsultaUSD: 10,
  coseguroOSDE: 2000,
  mesVigencia: 'FEBRERO 2026',

  // Porcentajes sobre consulta base
  porcentajes: {
    primera:           1.3,   // +30%
    sobreturno:        1.5,   // +50%
    sobreturnoprimero: 1.8,   // +80%
    receta:            0.7,   // 70%
    certificado:       0.7,   // 70%
    informe:           2.5,   // 250%
    apto:              1.8,   // consulta + 80%
    aptoanac:          2.3,   // consulta + 130%
    noapto:            1.8,   // consulta + 80%
    portacion:         2.5,   // 250%
  },

  // Recargos regionales
  recargosRegionales: {
    gba:  0.15,  // +15%
    caba: 0.30,  // +30%
  }
};

/**
 * Calcula todos los precios en pesos argentinos
 */
function calcularPrecios(config) {
  const base = config.precioConsultaUSD * config.valorDolarBlue;

  const precios = {
    particular: base,
    presencial: base,
    online: base,
    primera: Math.round(base * config.porcentajes.primera),
    sobreturno: Math.round(base * config.porcentajes.sobreturno),
    sobreturnoprimero: Math.round(base * config.porcentajes.sobreturnoprimero),
    osde: config.coseguroOSDE,
    receta: Math.round(base * config.porcentajes.receta),
    certificado: Math.round(base * config.porcentajes.certificado),
    informe: Math.round(base * config.porcentajes.informe),
    apto: Math.round(base * config.porcentajes.apto),
    aptoanac: Math.round(base * config.porcentajes.aptoanac),
    noapto: Math.round(base * config.porcentajes.noapto),
    portacion: Math.round(base * config.porcentajes.portacion),
    mes: config.mesVigencia,
  };

  return precios;
}

/**
 * Calcula precios con recargo regional
 */
function calcularPreciosRegion(precios, porcentajeRecargo) {
  const preciosRegion = {};
  for (const [key, valor] of Object.entries(precios)) {
    if (typeof valor === 'number') {
      preciosRegion[key] = Math.round(valor * (1 + porcentajeRecargo));
    } else {
      preciosRegion[key] = valor;
    }
  }
  return preciosRegion;
}

/**
 * Formatea un precio como string con separador de miles
 */
function formatearPrecio(valor) {
  if (typeof valor !== 'number') return valor;
  return valor.toLocaleString('es-AR');
}

// Calcular precios
const precios = calcularPrecios(CONFIG_PRECIOS);
const preciosGBA = calcularPreciosRegion(precios, CONFIG_PRECIOS.recargosRegionales.gba);
const preciosCABA = calcularPreciosRegion(precios, CONFIG_PRECIOS.recargosRegionales.caba);

/**
 * Inyecta los precios en el DOM
 * Busca elementos con clase "precio" y atributo data-precio-key
 */
document.addEventListener('DOMContentLoaded', function() {
  const elementos = document.querySelectorAll('.precio');

  elementos.forEach(function(el) {
    const key = el.getAttribute('data-precio-key');
    if (key && precios[key] !== undefined) {
      el.textContent = formatearPrecio(precios[key]);
    }
  });
});
