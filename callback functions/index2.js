function formatName(firstName, lastName, callback){
    return callback(firstName, lastName);
}
// "John Doe"
formatName("John", "Doe", function(first, last){
    console.log(`${first} ${last}`)
})
// "Doe. John"
formatName("John", "Doe", function(first, last){
    console.log(`${last} ${first}`)
})
// 'J. Doe
formatName("John", "Doe", function(first, last){
    console.log(`${first.charAt(0)}. ${last}`)
})