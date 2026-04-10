// Solicitar números
let num1 = Number(prompt("Ingresa el primer número:"));
let num2 = Number(prompt("Ingresa el segundo número:"));
let num3 = Number(prompt("Ingresa el tercer número:"));

// Validar que sean números
if (isNaN(num1) || isNaN(num2) || isNaN(num3)) {
    console.log("Error: Debes ingresar solo números.");
} else {

    // Verificar si todos son iguales
    if (num1 === num2 && num2 === num3) {
        console.log("Los números son iguales:", num1, num2, num3);
    } else {

        // Guardar en arreglo
        let numeros = [num1, num2, num3];

        // Ordenar de menor a mayor
        numeros.sort((a, b) => a - b);

        // Mostrar resultados
        console.log("Mayor a menor:", numeros.slice().reverse().join(", "));
        console.log("Menor a mayor:", numeros.join(", "));
    }
}