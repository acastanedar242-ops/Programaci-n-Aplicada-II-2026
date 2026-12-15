/*
Este es un comentario Muiltilinea
*/
let curso = "Programación Aplicada II";
let periodo = "2026-2";
var anio = 2026;
const universidad = "UNC";
console.log(curso);
console.log(periodo);
console.log(anio);
console.log(universidad);

periodo = "2027-1";
console.log(periodo);


/*
Ejercicio de variables y tipos de datos
*/
let nombre = "Angel";
let apellido = "Castañeda";
let edad = 21; 
let tieneMascota = true; 

console.log(nombre);
console.log(apellido);
console.log(edad);
console.log(tieneMascota);

console.log(typeof nombre);       
console.log(typeof apellido);     
console.log(typeof edad);         
console.log(typeof tieneMascota); 

/*
Operaciones aritméticas y concatenación de strings
*/

let numero1 = 10;
let numero2 = 20;
let suma = numero1 + numero2;
console.log(suma);
console.log(suma + periodo);    // Concatenación de string y número

/*let nombreIngresado = prompt("Ingrese su nombre");
console.log("¡tu nombre es! " + nombreIngresado);





// 1. Pedir nombre mediante prompt y mostrarlo en consola junto con saludo
let nombreIngresado = prompt("Ingrese su nombre:");
let saludo = "¡Hola, " + nombreIngresado + "!";
console.log(saludo);

// 2. Pedir un número mediante prompt, parsearlo, sumarlo a otro que se
//    encuentre almacenado en una variable y mostrar el resultado en consola

let numeroGuardado = 10;
let numeroIngresado = parseInt(prompt("Ingrese un número para sumarlo a " + numeroGuardado + ":"));
let resultadoSuma = numeroIngresado + numeroGuardado;
console.log("El resultado de la suma es: " + resultadoSuma);

// 3. Pedir un texto mediante prompt, luego otro, concatenarlos y mostrarlo
//    en un alerta

const BLANCO = " ";
let primerTexto = prompt("Ingrese el primer texto:");
let segundoTexto = prompt("Ingrese el segundo texto:");
let textoConcatenado = primerTexto + BLANCO + segundoTexto;
alert(textoConcatenado);
*/
/*
// Definición de la función con tres parámetros
function presentarSerie(nombre, apellido, serieFavorita) {
    return "Hola, " + nombre + " " + apellido + ", tu serie favorita es " + serieFavorita;
}

// Invocación de la función y visualización del resultado
let mensaje = presentarSerie("Angel", "Castañeda", "Breaking Bad");
console.log(mensaje);
alert(mensaje);


// Definición de la función que recibe 'nombre' y devuelve su largo
function obtenerLargoNombre(nombre) {
    return nombre.length;
}

let largo = obtenerLargoNombre("Angel");
console.log(largo); 

function sumarEdades(edad) {
    let numero = 5;
    let nuevaEdad = edad + numero;
    console.log("Nueva edad: " + nuevaEdad + " años");
}

sumarEdades(21);
console.log(numero); // Esto generará un error porque 'numero' está fuera del alcance de la función


let nombre1 = "Angel";

function saludar(parametro){
    let nombre = prompt("Ingre su nombre");
    console.log("Hola "+nombre);
}
saludar(nombre);
console.log(nombre);

*/


// Variables globales
const IGV = 0.18;
let montoTotal = 0;

function calcularTotalVenta(monto) {
    let impuesto = monto * IGV;
    montoTotal = monto + impuesto;
    return montoTotal;
}

let montoIngresado = parseFloat(prompt("Ingrese el monto de la venta:"));

let totalPagar = calcularTotalVenta(montoIngresado);

console.log("El total de la venta con IGV es: " + totalPagar);
alert("El total de la venta con IGV es: " + totalPagar);