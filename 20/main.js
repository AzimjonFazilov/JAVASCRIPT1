//File1

//task1
// function inclusiveArray(num, num1) {
//     if (num > num1) {
//         return [num];
//     }
//     let result = [];
//     for (let i = num; i <= num1; i++) {
//         result.push(i);
//     }
//     return result;
// }
// console.log(inclusiveArray(1, 5)
// );


//task2
// function isumOddAndEven(num) {
//     let cnt = 0
//     let odd=0
//     for (let i = 0; i < num.length; i++) {
//         if (num[i] % 2 == 0) {
//             cnt+=num[i]
//         }
//         else{
//             odd+=num[i]
//         }
//     }
//     return [cnt,odd]
// }
// console.log(isumOddAndEven([1, 2, 3, 4, 5, 6])
// );



//task3
// function flattenCurve(arr) {
//     let sum = 0;
//     let res = [];
//     for (let i = 0; i < arr.length; i++) {
//         sum += arr[i];
//     }
//     let avg = sum / arr.length;
//     for (let i = 0; i < arr.length; i++) {
//         res.push(avg);
//     }
//     return res;
// }
// console.log(flattenCurve([1, 2, 3, 4, 5]));



//task4
// function squarePatch(num) {
//     let cnt=[]
//     for (let i = 0; i < num; i++) {
//         let res=[]
//         for (let j = 0; j < num; j++) {
//             res.push(num)
//         }
//         cnt.push(res)
//     }
//     return cnt
// }
// console.log(squarePatch(3)
// );



//task5
// function sumEveryNth(num, num1) {
//     let sum = 0
//     for (let i = num1 - 1; i < num.length; i++) {
//         sum += num[i]
//     }
//     return sum
// }
// console.log(sumEveryNth([7, 3, 10, 4, 5, 8, 4, 9, 6, 9, 10, 1, 4], 4));



//task6
// function measureDepth(num) {
//     let sum = 0
//     for (let i = 0; i < num.length; i++) {
//         sum.push(num[i])
//     }
//     return sum
// }
// console.log(measureDepth([]));

//task7
// function numberBoom(num,num1) {
//     for (let i = 0; i < num.length; i++) {
//        if (num.includes(num1)) {
//         return "Boom"
//        }
//     }
//     return "there is no 7 in the array"
// }
// console.log(numberBoom([1, 2, 3, 4, 5, 6, 7], 8)
// );




//task8
// function sumArraysSort(...arrays) {
//     let result = [];
//     for (let arr of arrays) {
//         let sum = 0;
//         for (let num of arr) {
//             sum += num;
//         }
//         result.push(sum);
//     }
//     return result;
// }
// console.log(sumArraysSort([1, 2, 3], [4, 5, 6])
// );


//task9
// function factionNumArray(arr) {
//     let result = [];
//     for (let i = 0; i < arr.length; i++) {
//         let fact = 1;
//         for (let j = 2; j <= arr[i]; j++) {
//             fact *= j;
//         }
//         result.push(fact);
//     }
//     return result;
// }
// console.log(factionNumArray([1, 2, 3, 4, 5]));



//task11
// function searchIndex(arr, num) {
//     let result = [];
//     for (let i = 0; i < arr.length; i++) {          
//         for (let j = 0; j < arr[i].length; j++) {   
//             if (arr[i][j] === num) {
//                 result.push([i, j]);                 
//             }
//         }
//     }
//     return result;
// }
// console.log(searchIndex([[1, 2], [3, 4]], 1));



//task12
// function numIndexArray(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] !== i) {
//             return false;
//         }
//     }
//     return true;
// }
// console.log(numIndexArray([0, 1, 2, 3, 4, 5, 6, 6])
// );




//tsk13
// function sumOfCubes(arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {                                                  
//         sum += arr[i] ** 3;
//     }
//     return sum; 
// }
// console.log(sumOfCubes([1,5,9]));


//task14
// function compact(arr) {
//   let cnt = []
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i]) {       
//       cnt.push(arr[i])  
//     }
//   }
//   return cnt
// }
// console.log(compact([1, false, ""]))



//task15
