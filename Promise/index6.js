function receivesString(str) {
    return new Promise((resolve, reject) =>{
        str === null || str === undefined ? reject("Error: Input is null or undefined") : resolve(str.toUpperCase())
    });
}
receivesString(null)
.then(result => console.log(result))
.catch(error => console.log(error));
    