//task1
// function maxNumberFinder() {
//     let max = -999999
//     return (num) => {
//         if (num > max) {
//             max = num
//         }
//         return max
//     }
// }
// let findMax = maxNumberFinder()
// console.log(findMax(10));
// console.log(findMax(5));
// console.log(findMax(25));


//task1
// function shiftToLeft(x, n) {
//     if (n === 0) {
//         return x;
//     }
//     return shiftToLeft(x * 2, n - 1);
// }
// console.log(shiftToLeft(10, 3));

//task2
// function sumBinaryDigits(num, i = 1, cnt = 0) {
//     if (num <= 0) {
//         return cnt
//     }
//     cnt += num % 10 * i
//     return sumBinaryDigits(num = Math.floor(num / 10), i += i, cnt)
// }
// console.log(sumBinaryDigits(1101));




//task3
// function sumNumbers() {
//     let cnt = 0
//     return (num) => {
//         cnt += num
//         return cnt
//     }
// }
// let addNumbers = sumNumbers()
// console.log(addNumbers(3));
// console.log(addNumbers(3));
// console.log(addNumbers(3));



//task4
// function averageCalculator() {
//     let cnt = 0
//     let count = 0
//     return (num) => {
//         count++
//         cnt+=num
//         return cnt/count
//     }
// }
// let calculateAverage = averageCalculator()
// console.log(calculateAverage(10));
// console.log(calculateAverage(15));



//task5
// function sequenceGenerator(num) {
//     let cnt = 0
//     return () => {
//         cnt += num
//         return cnt
//     }
// }
// let generateSequence = sequenceGenerator(2)
// console.log(generateSequence());
// console.log(generateSequence());



//task6
// function isArmstrong(num, cnt = 0, i = num) {
//     if (i <= 0) {
//         return cnt == num
//     }
//     cnt += Math.pow(i % 10, num.toString().length)
//     return isArmstrong(num,cnt,i=Math.floor(i/10))
// }
// console.log(isArmstrong(123));



//task7
// function isMultiple(a, b, i = 0) {
//     if (i == 1) {
//         return a % b == 0
//     }
//     return isMultiple(a, b, i =+ 1)
// }
// console.log(isMultiple(10,5));




//task8
// function isMultipleOf(num) {
//     return (num1) => {
//         return num1 % num == 0
//     }
// }
// let checkMultipleOfThree = isMultipleOf(3)
// console.log(checkMultipleOfThree(9));
// console.log(checkMultipleOfThree(10));




//task9
// function sumFibonacci(num, cnt = 1, a = 0, b = 1, res = 0) {
//     if (num <= 1) {
//         return cnt
//     }
//     res = a + b
//     a = b
//     b = res
//     cnt += res
//     return sumFibonacci(num -= 1, cnt, a, b, res)
// }
// console.log(sumFibonacci(6));











//task1
// function shiftToLeft(a,b) {
//     if (b===0) {
//         return a
//     }
//     return shiftToLeft(a * 2, b - 1)
// }
// console.log(shiftToLeft((5, 2)));



// task3
function makePlusFunction(num) {
    let cnt = 0
    return (num1) => {
        return cnt = num + num1
    }
}
let strin = makePlusFunction(5)
console.log(strin(2));
console.log(strin(2));

//task2
// function numToString(num) {
//     return (num1) => {
//         if (typeof num == "number") {
//             return num.toString + " is string"
//         }
//         if (typeof num1 == "string") {
//             return num1.Number(num1)   +"is number"
//            }
//     }
// let
// }