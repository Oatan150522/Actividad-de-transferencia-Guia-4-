//Contador de pares y impares
// Crea un programa que: permita al usuario ingresar 10 números. Al final, muestra cuántos fueron pares y cuántos impares.

import prompt from 'prompt-sync';
const input = prompt();

let contadorPares = 0;
let contadorImpares = 0;
for (let i = 0; i < 10; i++) {
    const numero = parseInt(input(`Ingresa el número ${i + 1}: `));
    if (numero % 2 === 0) {
        contadorPares++;
    } else {
        contadorImpares++;
    }
}

console.log(`Cantidad de números pares: ${contadorPares}`);
console.log(`Cantidad de números impares: ${contadorImpares}`);

