
// task1
// function longestTime(a, b, c) {
//     hour = a * 3600
//     minut = b * 60
//     second = c
//     if (hour > minut && hour > second) {
//         return a
//     }
//     else if (minut > hour && minut > second) {
//         return b
//     }
//     else {
//         return c
//     }
// }
// console.log(longestTime(1, 59, 3589));
// task2
// function same(number) {
//     let a = Math.floor(number / 100);
//     let b = Math.floor((number % 100) / 10);
//     let c = number % 10;
//     return a === b || a === c || b === c;
// }
// console.log(same(197));
// task3
// function isLargerSwap(number) {
//     let tens = Math.floor(number / 10);
//     let ones = number % 10;
//     let num = ones * 10 + tens;
//     return number > num;
// }
// console.log(isLargerSwap(53));
// task4
// function addUp(num) {
//     let cnt = 0
//     for (let i = 0; i <= num; i++) {
//         cnt += i
//     }
//     return cnt
// }
// console.log(addUp(4567));
//task14
// function addUp(num) {
//     let cnt = 1
//     for (let i = 1; i <= num; i++) {
//         cnt *= i
//     }
//     return cnt
// }
// console.log(addUp(5));
//task9
// function addUp(num) {
//     let cnt = 0
//     for (let i = 0; i <= num; i++) {
//         cnt += i
//     }
//     return cnt
// }
// console.log(addUp(12));
//task12
// function isLargerSwap(number) {
//     let tens = Math.floor(number / 10);
//     let ones = number % 10;
//     let num = ones + tens;
//     return num;
// }
// console.log(isLargerSwap(38));
//task13
// function isPrime(number) {
//     let i=2
//     if (number % i == 0) {
//         return false
//     }
//     else {
//         return true
//     }
// }
// console.log(isPrime(2));
//task5
// function differentIndex(a, b, c) {
//     if (a === b) {
//         return 3;
//     } else if (a === c) {
//         return 2;
//     } else {
//         return 1;
//     }
// }
// console.log(differentIndex(5,5,10));
//task7
