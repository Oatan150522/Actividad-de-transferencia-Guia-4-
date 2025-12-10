//Promedio de notas
//Crear un programa que: lea las notas de 5 estudiantes. Calule el promedio de cada uno y determine, mediante condicionales, si aprueba (nota >= 3.0) o reprueba. Usa ciclos para ingresar los datos de manera ingresada.

import promptSync from 'prompt-sync';
const prompt = promptSync();

for (let i = 1; i <= 5; i++) {
    console.log(`\nEstudiante ${i}:`);
    let nombre = prompt('Ingrese el nombre del estudiante:');
    let nota = parseFloat(prompt('Ingrese la nota del estudiante (0.0 - 5.0): '));  

    if (isNaN(nota) || nota < 0.0 || nota > 5.0) {
        console.log('Nota inválida. Por favor ingrese una nota entre 0.0 y 5.0.');
        i--;    
        continue;
    }

    if (nota >= 3.0) {
        console.log(`El estudiante ${nombre} ha aprobado con una nota de ${nota.toFixed(2)}.`);
    } else {
        console.log(`El estudiante ${nombre} ha reprobado con una nota de ${nota.toFixed(2)}.`);
    }   
}

