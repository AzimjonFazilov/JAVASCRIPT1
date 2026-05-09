//task1
// function strDiapozone(a) {
//     let cnt=""
//     let i = 0
//     while (i<=a) {
//         i++
//         cnt +=i
//     }
//     return cnt
// }
// console.log(strDiapozone(5));
//task2
//task4
// function superSearch(a, b) {
//     let cnt = ""
//     for (let i = a; i > 0; i = Math.floor(i / 10)) {
//         if (i % 10 != b) {
//             cnt += i % 10
//         }
//         let res = ""
//         for (let i = Number(cnt); i > 0; Math.floor(i / 10)) {
//             res += i % 10
//         }
//         return res

//     }
// }
// console.log(superSearch(1121212, 1));
//task5
// function maxNum(a) {
//     let maxNum = 0
//     let minNum=9999999
//     for (let i = a; i > 0; i = Math.floor(i / 10)) {
//         if (i % 10 > maxNum) {
//             maxNum = i % 10
//         }
//         if(i%10 < minNum)
//         {
//             minNum=i%10
//         }
//     }
//     return Math.ceil(Math.random( maxNum )) 
// }
// console.log(maxNum(100, 1000));

// function gerDeap(a, b) {
//   let result = "";

//   for (let i = a; i <= b; i++) {
//     if (i === b) {
//       result += i;
//     } else {
//       result += i + ", ";
//     }
//   }

//   return result;
// }
// console.log(gerDeap(1, 3));
//task6
// function calculator(num1, op, num2) {
//     if (op === "+") {
//         return num1 + num2;
//     }
//     if (op === "-") {
//         return num1 - num2;
//     }
//     if (op === "*") {
//         return num1 * num2;
//     }

//     if (op === "/") {
//         return num1 / num2;
//     }
//     if (op === "%") {
//         return num1 % num2;
//     }
// }
// console.log(calculator(1, "+", 2));

//task8
// function grades(score) {
//     if (score === 5) {
//         return "Great";
//     }
//     if (score === 4) {
//         return "Good";
//     }
//     if (score === 3) {
//         return "Will do";
//     }

// }
// console.log(grades(10));

//task10
// function isNum(value) {
//     if (typeof value === "number") {
//         return true
//     }
//   else {
//     return false
//   }
// }
// console.log(isNum(1));
//task2







