//task1\\
// function sumOfCubes(arr) {
//     let cnt = 0
//     for (let i = 0; i < arr.length; i++) {
//         cnt += arr[i]**3
//     }
//     return cnt
// }
// console.log(sumOfCubes([1, 5, 9]));


//task2\\
// function compact(arr) {
//     let cnt=[]
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i]>0) {
//             cnt.push(arr[i])
//         }
//     }
//     return cnt
// }
// console.log(compact([0, 1, false,true, 2,"", 3]));



//task3\\
// function evanLast(arr) {
//     let cnt = 0
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] % 2 == 0) {
//          cnt+=arr[i]*arr.at(-1)
//         }
//     }
//     return cnt
// }
// console.log(evanLast([2, 3, 4, 5]));




//task4\\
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


//task5\\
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



//task6\\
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