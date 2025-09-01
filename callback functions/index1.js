function counter(callback){
    let count = 1;
    function increment(){
        if(count < 6){
            callback(count);
            count++;
            setTimeout(increment, 1000);
        }
    }
     increment()
}
counter((num) => console.log(num))