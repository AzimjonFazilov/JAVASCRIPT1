


// // task4
// function sumEvenDigits(a) {
//     cnt = 0
//     for (let i = a; i > 0; i = Math.floor(i / 10)) {
//         if (i % 2 == 0) {
//             cnt += i % 10
//         }
//     }
//     return cnt
// }
// console.log(sumEvenDigits(347826));

//task6
// function countSevens(num) {
//   let count = 0;
//   num = Math.abs(num);

//   while (num > 0) {
//     if (num % 10 === 7) {
//       count++;
//     }
//     num = Math.floor(num / 10);
//   }

//   return count;
// }

// console.log(countSevens(707771));
//task9
// function sumEvenDigits(a) {
//     cnt = 0
//     for (let i = a; i > 0; i = Math.floor(i / 10)) {
//         cnt += i % 10
//         if (i > i ) {
//             return true
//         }
//         else{
//             return false
//         }
//     }
//     return cnt

// }
// console.log(sumEvenDigits(57362));

//task7
// function countDivisible(a, b) {
//     let cnt = 0;
//     for (let i = a; i <= b; i++) {
//         if (i % 2 === 0 && i % 3 === 0) {
//             cnt++;
//         }
//     }
//     return cnt;
// }

// console.log(countDivisible(1, 20)); 


//task5
// function digitDiff(a) {
//     let cnt = 0
//     let zard = 1
//     for (let i = a; i > 0; i = Math.floor(i / 10)) {
//         cnt += i % 10
//         zard *= i % 10
//     }
//     return  zard-cnt
// }
// console.log(digitDiff(243));

// Task 1
// function Multi(num){
//   let res= ""
//   for (let i = num; i > 0; i=Math.floor(i / 10)){
//     res += i % 10

//   }

//   let res1 = ""

//   for (let i = res; i > 0; i=Math.floor(i / 10)) {
//     res1 += i % 10 * 2

//   }
//    return res1
// }

//   console.log(Multi(425));

//task2
// function sumEvenRange(a, b) {
//   let aaa = Math.min(a, b);
//   let bbb = Math.max(a, b);
//   let sum = 0;
//   for (let i = aaa; i <= bbb; i++) {
//     if (i % 2 === 0) {
//       sum += i;
//     }
//   }
//   return sum;
// }
// console.log(sumEvenRange(-10, -4));