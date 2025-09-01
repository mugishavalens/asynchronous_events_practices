function calculate(num1, num2, operationCallack){
    return operationCallack(num1, num2)
}

// additon
function add(a,b){
    return `Addition callback: ${a + b} (for ${a}, ${b})`;
}
// multiplication
function multiply(a,b){
    return `Multiplication callback: ${a * b} (for ${a}, ${b})`;
}
// division
function divide(a,b){
    return `Division callback: ${a / b} (for ${a}, ${b})`;
}

console.log(calculate(10, 5, add))
console.log(calculate(10, 5, multiply))
console.log(calculate(10, 5, divide))