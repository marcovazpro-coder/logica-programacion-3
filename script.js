// Obtener los elementos del DOM
const inputNumero = document.getElementById("numero");
const btnCalcular = document.getElementById("btnCalcular");
const resultado = document.getElementById("resultado");

// Escuchar el evento click del botón
btnCalcular.addEventListener("click", function () {

    // Obtener el valor introducido por el usuario
    const numero = Number(inputNumero.value);

    // Validar el número
    if (inputNumero.value.trim() === "" || !Number.isInteger(numero) || numero < 0) {
        resultado.textContent = "Introduce un número entero positivo o cero.";
        return;
    }

    // Variable para almacenar el factorial
    let factorial = 1;

    // Calcular el factorial
    for (let i = 1; i <= numero; i++) {
        factorial *= i;
    }

    // Mostrar el resultado en el DOM
    resultado.textContent = `${numero}! = ${factorial}`;
});