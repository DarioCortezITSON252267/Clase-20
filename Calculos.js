function calcular(num1, num2, callback) {
    const resultado = callback(num1, num2);
    console.log("El resultado de la operacion es: ", resultado);
}

// Definimos los callbacks para cada tipo de operación
const sumar = (a, b) => a + b;
const restar = (a, b) => a - b;
const multiplicar = (a, b) => a * b;
const dividir = (a, b) => {
    if (b === 0) return "Error: División por cero";
    return a / b;
};

calcular(10, 5, sumar);        
calcular(10, 5, restar);       
calcular(10, 5, multiplicar);
calcular(10, 5, dividir);