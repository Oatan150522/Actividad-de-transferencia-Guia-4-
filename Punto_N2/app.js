//Tabla de multiplicar del personalizada
//Crear un programa que dado un numero ingresado por el usuario, muestre su tabla de multiplicar hasta el 12. El ciclo debe permitir el proceso si el usuario desea consultar otra tabla.
import PromptSync from 'prompt-sync';
const prompt = promptSync();

let continuar = 's';

while (continuar.toLowerCase() === 's') {
    const numero = parseInt(prompt('Ingrese un numero para ver su tabla de multiplicar: '));
    console.log(`Tabla de multiplicar del ${numero}:`);
    for (let i = 1; i <= 12; i++) {
        console.log(`${numero} x ${i} = ${numero * i}`);
    }
    continuar = prompt('¿Desea consultar otra tabla? (s/n): ');
}
console.log('Gracias por usar el programa de tablas de multiplicar.');