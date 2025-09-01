// function add(x, y) {
//     return new Promise((resolve) => {
//         resolve(x + y);
//     });
// }
// function multiply(x, y) {
//     return new Promise((resolve) =>{
//         resolve(x * y);
//     })
// }
// function divide(x, y) {
//     return new Promise((resolve) =>{
//         resolve(x / y);
//     })
// }
// async function calculate(x, y){
//     const sum = await add(x, y);
//     const product = await multiply(x, y);
//     const division = await divide(x, y);
//     return `The sum is ${sum}, the product is ${product}, and the quotient is ${division}`;
// }
// calculate(10, 5)
// .then(result => console.log(result))
// .catch(error => console.log(error));


async function add(a, b) {
    return a + b;
}
// Async function to multiply a number by 2
async function multiplyByTwo(num) {
    return num * 2;
}

// Async function to subtract 5 from a number
async function subtractFive(num) {
    return num - 5;
}
// Main async function to chain the operations
async function calculate(a, b) {
    try {
        const sum = await add(a, b);
        const multiplied = await multiplyByTwo(sum);
        const result = await subtractFive(multiplied);
        return `The sum is ${sum}, the product is ${multiplied}, and ther esult is ${result}`;
    } catch (error) {
        console.log("Error:", error);
    }
}

calculate(3, 2).then(result => console.log( result));
