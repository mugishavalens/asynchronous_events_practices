
async function divideNumbers(a, b) {
    if (b === 0) {
        throw new Error("Division by zero is not allowed");
    }
    return a / b;
}

async function performDivision() {
    try {
        const result1 = await divideNumbers(10, 2);
        console.log(result1); 

        const result2 = await divideNumbers(10, 0);
        console.log(result2);
    } catch (error) {
        console.log(error.message);
    }
}

performDivision();
