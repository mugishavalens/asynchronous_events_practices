function transformString(text, callback1, callback2){
    return callback1(callback2(text));
}
// with uppercase
function toUpperCase(str){
    return str.toUpperCase();
}
// with reverse
function reverseString(str){
    return str.split('').reverse().join('');
}

console.log(transformString("hello world", toUpperCase, reverseString));