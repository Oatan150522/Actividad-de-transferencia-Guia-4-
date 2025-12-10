//Cajero automatico
//Crea un programa que: simule un cajero automático. El usuario inicia con un saldodefinido en una variable constante. Podrá retirar dinero varias veces mientras tenga fondos suficientes. Si intenta retirar más de lo que tiene, debe aparecer un mensaje deerror y no permitir la transacción.

const saldoInicial = 1000; // Saldo inicial del usuario
let saldoActual = saldoInicial; 

const prompt = require('prompt-sync')(); 
console.log("Bienvenido al cajero automático.");

while (true) {
    console.log(`Tu saldo actual es: $${saldoActual}`);
    const retiro = parseFloat(prompt("¿Cuánto dinero deseas retirar? (Ingresa 0 para salir): "));

    if (retiro === 0) {
        console.log("Gracias por usar el cajero automático. ¡Hasta luego!");
        break;
    }
    if (retiro > saldoActual) {
        console.log("Error: Fondos insuficientes para realizar esta transacción.");
    }
    else if (retiro > 0) {
        saldoActual -= retiro;
        console.log(`Has retirado $${retiro}. Tu nuevo saldo es: $${saldoActual}`);
    }
    else {
        console.log("Por favor, ingresa una cantidad válida.");
    }
}
