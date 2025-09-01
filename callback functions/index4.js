function filterArray(array, testCallback){
    return testCallback(array)
}
// even numbers test
function evenNumbers(array){
    return array.filter(num => num % 2 === 0)
}

// numbers greater than 5
function greaterThanFive(array){
    return array.filter(num => num > 5);
}
console.log(filterArray([1,2,3,4,5,6,7,8,9,10], evenNumbers))
console.log(filterArray([1,2,3,4,5,6,7,8,9,10], greaterThanFive))