// console.log
// (
//    (function (a,b) {
//         return Math.ceil(a/b)
//     })(10,12)
// );
// let sum = function (a, b) {
//     return a + b
// }
// console.log(sum(10,20));







// task1 
// function makesTen(a,b) {
//     if (a==10 || b==10) {
//         return true
//     }
//     else if (a+b==10) {
//         return true
//     } else {
//         return false
//     }
// }
// console.log(makesTen(1,5));


// task2
// function sumOfPrime(a,b) {
//     let sum=a+b
//     let cnt=0
//     for (let i = 1; i < sum; i++) {
//         if(sum%i==0){
//             cnt++
//         }
//     }
//      return cnt <=2 ? true : false
// }
// console.log(sumOfPrime(2,9));


// task4
// function addUp(a,b) {
//     let cnt = 1
//     for (let i = 0; i < b; i++) {
//         cnt *= a
//     }
//     return cnt
// }
// console.log(addUp(5,5));

// task5
// function largestSwap(num) {
//     let tens = Math.floor(num / 10);
//     let ones = num % 10;

//     if (tens > ones) {
//         return true;  
//     } else if (tens < ones) {
//         return false; 
//     } else {
//         return true;  
//     }
// }
// console.log(largestSwap(43)); 

// task7
// function numbersSquares(n) {
//     let sum = 0;
//     for (let i = 1; i <= n; i++) {
//         sum += i * i;  
//     }
//     return sum;
// }
// task11
// function addUp(num) {
//     let cnt = 1
//     for (let i = 1; i <= num; i++) {
//         cnt *= i
//     }
//     return cnt
// }
// console.log(addUp(4));
//task13
// function numbersSquares(n) {
//     let sum = 0;
//     for (let i = n; i <= 10; i++) {
//         sum += i + n;  
//     }
//     return sum;
// }

// console.log(numbersSquares(2)); 
//task14
// function addDigits(num) {
//     let cnt = 0
//     for (let i = num; i > 0; i = Math.floor(i / 10)) {
//         cnt += i % 10
//     }
//     return cnt
// }
// console.log(addDigits(12345));



// console.log(numbersSquares(2)); 

//task15
// function calculateFuel(a) {
//     let num=a
//     let num1=a*10
//     return num1
// }
// console.log(calculateFuel(15));


