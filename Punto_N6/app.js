//Juego adivinador
// Crea un programa que: genere un número aleatorio entre 1 y 20. El usuario intentará adivinarlo y el ciclo repetirá los intentos hasta que lo logre. Cada vez que falle, el programa debe indicar si el número buscado es mayor o menor que el ingresado.


import promptSync from "prompt-sync";
const prompt = promptSync();

const secreto = Math.floor(Math.random() * 20) + 1;

let adivinado = false;

while (!adivinado) {
  const entrada = prompt('Adivina un número entre 1 y 20: ');
  const numero = Number(entrada);

  if (Number.isNaN(numero)) {
    console.log('Por favor ingresa un número válido.');
    continue;
  }

  if (numero === secreto) {
    console.log('¡Correcto! Adivinaste el número.');
    adivinado = true;
  } else if (numero < secreto) {
    console.log('El número buscado es MAYOR.');
  } else {
    console.log('El número buscado es MENOR.');
  }
}



