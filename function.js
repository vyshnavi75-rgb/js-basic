function add(x, y) {
    return x + y;
}

console.log(add(7, 4));   
console.log(add(8, 9));

function isEven(x) {
    return x % 2 === 0;
}

console.log(isEven(6));   
console.log(isEven(5));  

function multiplyWith2(arr) {
    for (let i = 0; i < arr.length; i++) {
        arr[i] = arr[i] * 2;
    }
    return arr;
}

const numbers = [2, 4, 7, 9];                                     
console.log(multiplyWith2(numbers));

function max(x, y) {
    return (x > y) ? x : y;
}

console.log(max(6, 3));    
console.log(max(14, 9));

function printNumbers(n) {
    if (n === 0) return;
    printNumbers(n - 1);
    console.log(n);
}

printNumbers(10);

function reverseString(str) {
    return str.split('').reverse().join('');
}

console.log(reverseString("bubble"));

function factorial(n) {
    if (n === 0 || n === 1) return 1;
    return n * factorial(n - 1);
}

console.log(factorial(6));

function isPalindrome(str) {
    const reversed = str.split('').reverse().join('');
    return str === reversed;
}

console.log(isPalindrome("level"));  
console.log(isPalindrome("ballon"));

function sumArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum;
}

console.log(sumArray([2, 4, 6, 8, 10])); 

function findLargest(arr) {
    let max = arr[0];
    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > max) {
            max = arr[i];
        }
    }
    return max;
}

console.log(findLargest([3, 7, 17, 5, 1]));

function averageArray(arr) {
    let sum = 0;
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i];
    }
    return sum / arr.length;
}

console.log(averageArray([1, 3, 5, 7]));

function isPrime(n) {
    if (n < 2) return false;
    for (let i = 2; i <= Math.sqrt(n); i++) {
        if (n % i === 0) return false;
    }
    return true;
}

console.log(isPrime(11));  
console.log(isPrime(9));