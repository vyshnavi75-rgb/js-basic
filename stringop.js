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

function toUpperCaseStr(str) {
    return str.toUpperCase();
}

console.log(toUpperCaseStr("vyshnavi kasthuri"));

function toLowerCaseStr(str) {
    return str.toLowerCase();
}

console.log(toLowerCaseStr("vyshnavi kasthuri"));

function toLowerCaseStr(str) {
    return str.toLowerCase();
}

console.log(toLowerCaseStr("CODING KRISHNA"));

function contains(str, substr) {
    return str.includes(substr);
}

console.log(contains("Welcome to codingkrishna", "coding")); 
console.log(contains("Welcome to codingkrishna", "python")); 

function countCharacters(str) {
    return str.replace(/\s/g, '').length;
}

console.log(countCharacters("Coding Krishna Site"));

function extractSubstring(str, start, end) {
    return str.substring(start, end);
}

console.log(extractSubstring("Coding Krishna Site", 0, 7));

function isPalindrome(str) {
    const cleanStr = str.replace(/\s+/g, '').toLowerCase();
    return cleanStr === cleanStr.split('').reverse().join('');
}

console.log(isPalindrome("level")); 
console.log(isPalindrome("Vyshnavi Kasthuri"));

function repeatString(str, count) {
    return str.repeat(count);
}

console.log(repeatString("Hello ", 5));


function removeSpaces(str) {
    return str.replace(/\s+/g, '');
}

console.log(removeSpaces("nature is a beautiful thing"));


function indexOfSubstring(str, substr) {
    return str.indexOf(substr);
}

console.log(indexOfSubstring("Welcome to the world of science", "world"));
console.log(indexOfSubstring("Welcome to the world of science", "javascript"));