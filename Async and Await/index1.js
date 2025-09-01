function afterTimne(ms){
    return new Promise(resolve=> setTimeout(resolve, ms)
    );
}
async function getString(){
    await afterTimne(2000);
    return "Mugisha returns after 2 seconds"
}
getString()
.then(result => console.log(result))
.catch(error => console.log(error));