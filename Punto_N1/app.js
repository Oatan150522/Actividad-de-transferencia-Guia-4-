//Numeros primos
//Crear un programa que muestre todos los números primos entre 1 y 50. Utiliza cliclos y condicionales para verififcar que numeros cumplen con la condicion de ser primos

import promptSync from 'prompt-sync';
const prompt = promptSync();

//Lógica para encontrar números primos entre 1 y 50
for (let numero = 1; numero <= 50; numero++) {
    let esPrimo = true;
}

//Verificar si el número es primo
for ( i = 2; i < n; i++) {
    if (n % i === 0) {
        esPrimo = false;
        break;
    }
}

//Mostrar el número si es primo
if (esPrimo && n > 1) {
    console.log(n + " es un número primo");
}