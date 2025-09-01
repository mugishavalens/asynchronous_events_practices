function functionCallback(callback){
    setTimeout(() =>{
        const data = { name: "Mugisha", age : 21};
        const error = null;
        callback(data, error);
    }, 1000)
}
function functionPromise(){
    return new Promise((resolve, reject) => {
        functionCallback((result, error) =>{
            error ? reject(error) : resolve(result);
        });
    });
}
functionPromise()
.then(result => console.log(result))
.catch(error => console.log(error));
