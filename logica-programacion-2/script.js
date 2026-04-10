let celsius;

// Validar entrada con ciclo
do {
    celsius = Number(prompt("Ingresa la temperatura en grados Celsius:"));

    if (isNaN(celsius)) {
        console.log("Error: Debes ingresar un número válido.");
    }

} while (isNaN(celsius));

// Conversiones
let kelvin = celsius + 273.15;
let fahrenheit = (celsius * 9/5) + 32;

// Mostrar resultados
console.log("Grados Kelvin:", kelvin);
console.log("Grados Fahrenheit:", fahrenheit);