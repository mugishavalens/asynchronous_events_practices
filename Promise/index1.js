const myPromise = new Promise((resolve, reject) =>{
    setTimeout(() =>{
        const success = Math.random() > 0.6; 
        success ? resolve("success!") : reject("Failure!")
    }, 1000)
})
.then(result => console.log(result))
.catch(error => console.log(error));