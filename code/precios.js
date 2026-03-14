/* 
var precios = {
    primera: 10000*1.3,
    particular: 10000,
    presencial: 10000,
    sobreturno: 15000,
    primer sobreturno: 18000,
    online: 10000,
    osde: 1700,
    receta: 6000,
    certificado: 8000,
    informe: 25000,
    apto:  18000,
    noapto: 18000,
    portacion: 25000,
    caba: precios.particular*1.15,
    mes: "NOVIEMBRE 2023",
    // ... otros valores de precios ...
    // ver si defino variables directos con porcentajes  quisiera definir estas varibles de otra forma 
    // por ejemplo convirtiendo a partir del valor en dolar blue de la consulta a  dolares en peso argentinos 
    // y luego agregando ej particular  10 dolares receta fuera de turno 60% de la consulta particular certificado 80 % de
    //  la consulta particular sobreturno 50 % mas a la connsulta particular // 
};

function obtenerPreciosGba(porcentaje) {
    var preciosGba = {};

    for (var precioKey in precios) {
        if (precios.hasOwnProperty(precioKey)) {
            var precioCba = precios[precioKey];
            var precioGba = precioCba * (1 + porcentaje / 100);
            preciosGba[precioKey] = precioGba; // Aquí se corrige el error
        }
    }

    return preciosGba;
}
var primeraparticular = precios.particular * 1.3; // precios.particularMas30
var preciosGba15 = obtenerPreciosGba(15); // Aumento del 15%
var preciosCABA = obtenerPreciosGba(30); // Aumento del 30%

*/
// Dolar blue actual - actualizar cuando cambie significativamente
// Produccion: FEBRERO 2026 - particular=$55.000 => valorDolarBlue=5500
const valorDolarBlue = 5500;

// Precio base de la consulta particular en dolares
const precioConsultaParticularDolares = 10;
// Coseguro OSDE (fijo, no depende del dolar)
const osdecoseguro = 8500;

// Funcion para redondear al multiplo de 500 mas cercano (precios prolijos)
function redondear(valor) {
    return Math.round(valor / 500) * 500;
}

// Precios en pesos = USD * dolar blue, con porcentajes segun tipo de servicio
// Produccion verificada: CORDOBA FEBRERO 2026
var precios = {
    primera:          redondear(precioConsultaParticularDolares * 1.273 * valorDolarBlue),  // $70.000
    particular:       redondear(precioConsultaParticularDolares * valorDolarBlue),           // $55.000
    presencial:       redondear(precioConsultaParticularDolares * valorDolarBlue),           // $55.000
    sobreturno:       redondear(precioConsultaParticularDolares * 1.545 * valorDolarBlue),   // $85.000
    sobreturnoprimero:redondear(precioConsultaParticularDolares * 1.636 * valorDolarBlue),   // $90.000
    online:           redondear(precioConsultaParticularDolares * valorDolarBlue),           // $55.000
    osde:             osdecoseguro,                                                          // $8.500
    receta:           redondear(precioConsultaParticularDolares * 0.727 * valorDolarBlue),   // $40.000
    certificado:      redondear(precioConsultaParticularDolares * 0.909 * valorDolarBlue),   // $50.000
    informe:          redondear(precioConsultaParticularDolares * 2.727 * valorDolarBlue),   // $150.000
    apto:             redondear(precioConsultaParticularDolares * 1.818 * valorDolarBlue),   // $100.000
    aptoanac:         redondear(precioConsultaParticularDolares * 2.182 * valorDolarBlue),   // $120.000
    noapto:           redondear(precioConsultaParticularDolares * 1.818 * valorDolarBlue),   // $100.000
    portacion:        redondear(precioConsultaParticularDolares * 2.727 * valorDolarBlue),   // $150.000
    mes: "MARZO 2026"
};

// Ahora podemos añadir 'caba' al objeto 'precios'.
precios.caba = precios.particular * 1.15;

function obtenerPreciosGba(porcentaje) {
    var preciosGba = {};

    for (var precioKey in precios) {
        if (precios.hasOwnProperty(precioKey) && typeof precios[precioKey] === 'number') {
            var precioCba = precios[precioKey];
            var precioGba = precioCba * (1 + porcentaje / 100);
            preciosGba[precioKey] = precioGba;
        }
    }

    return preciosGba;
}

// Ahora puedes calcular los precios ajustados para GBA y CABA usando la función 'obtenerPreciosGba'.
var preciosGba15 = obtenerPreciosGba(15); // Aumento del 15% para GBA
var preciosCABA = obtenerPreciosGba(30); // Aumento del 30% para CABA
