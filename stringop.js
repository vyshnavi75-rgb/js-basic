function countWords(str) {
    return str.trim().split(/\s+/).length;
}

const result = countWords("Hello world.");
console.log(result);


function compareStr(str1, str2) {
    return str1 === str2;
}

console.log(compareStr("vyshnavikasthuri", "vyshnavikasthuri")); 
console.log(compareStr("javascript", "JAVASCRIPT"));

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("javascript"));

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("javascript"));