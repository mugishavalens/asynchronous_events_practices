function nonNegativeNumber(num) {
    return new Promise((resolve, reject) =>{
        num > 0 ? resolve("Number is positive") : reject("Number is negative or zero");
    })
}
nonNegativeNumber(5)
.then(result => console.log(result))
.catch(error => console.log(error));