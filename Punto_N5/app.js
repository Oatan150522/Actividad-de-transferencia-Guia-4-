//Tienda de productos 
//Crea un programa que: simule la venta de productos. El usuario podrá registrar la compra de varios artículos hasta que decida no comprar más. Se debe calcular el total de la compra y aplicar un descuento del 10% si el valor supera los $100.000.


import promptSync from "prompt-sync";
const prompt = promptSync();

let totalCompra = 0;
let continuarComprando = true;
while (continuarComprando) {
    const precioProducto = parseFloat(prompt("Ingrese el precio del producto: "));
    totalCompra += precioProducto;

    const respuesta = prompt("¿Desea agregar otro producto? (s/n): ").toLowerCase();
    if (respuesta !== 's') {
        continuarComprando = false;
    }
}
if (totalCompra > 100000) {
    totalCompra *= 0.9; // Aplicar descuento del 10%
}           
console.log(`El total de la compra es: $${totalCompra.toFixed(2)}`);

