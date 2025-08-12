let celsius;

while (true) {
    let entrada = prompt("Ingrese la temperatura en grados Celsius:");

    celsius = Number(entrada);

    if (!isNaN(celsius)) {
        break;
    } else {
        alert("Error: Ingrese un número válido.");
    }
}

let kelvin = celsius + 273.15;
let fahrenheit = (celsius * 9/5) + 32;

console.log(`Grados Kelvin: ${kelvin}`);
console.log(`Grados Fahrenheit: ${fahrenheit}`);
