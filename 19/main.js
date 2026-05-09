//task1
// function mergeArrays(...arr) {
//     let empty=[]
//     for (let i = 0; i < arr.length; i++) {
//         for (let j = 0; j < arr[i].length; j++) {
//             empty.push(arr[i][j])
//         }
//     }
//     return empty
// }
// console.log(mergeArrays([1,2],[1,2],[5,8],[10,11]));



//task2
// function findIndex(arr,num) {
//     return arr.indexOf(num)
// }
// console.log(findIndex([1,2,3,4],5));



//task3
// function removeDuplicates(num) {
//     let empty = []
//     for (let i = 0; i < num.length; i++) {
//         if (empty.includes(num[i]) == false) {
//             empty.push(num[i])
//         }
//     }
//     return empty
// }
// console.log(removeDuplicates([1,2,3,4,5,5]));


//task4
// function removeNegatives(num) {
//     let empty = []
//     for (let i = 0; i < num.length; i++) {
//         if (num[i] > 0) {
//             empty.push(num[i])
//         }
//     }
//     return empty
// }
// console.log(removeNegatives([-1, 2, -3, 4, -5]));


//task5
// function calculateAverage(num) {
//     let empty = []
//     let cnt = 0
//     for (let i = 0; i < num.length; i++) {
//         cnt += num[i]
//         empty = cnt / num.length
//     }
//     return empty
// }
// console.log(calculateAverage([2, 4, 6, 8, 10])
// );


//task6
// function isPalindromeArray(num) {
//     for (let i = 0; i < num.length; i++) {

//     }
// }



// task7
// function arrBetween(num1, num2, arr) {
//     let cnt = []
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > num1 && arr[i]<num2) {
//             cnt.push(arr[i]) 
//         }
//     }
//     return cnt
// }
// console.log(arrBetween(3, 8, [1, 5, 95, 0, 4, 7]));




//task8
// function sumArray(num) {
//     let cnt=0
//     for (let i = 0; i < num.length; i++) {
//        cnt+=num[i]
//     }
//     return cnt
// }
// console.log(sumArray([-1, 0, 1])
// );







//task9
// function arrayValuesTypes(num) {
//     let cnt=[]
//     for (let i = 0; i < num.length; i++) {
//        cnt.push(typeof num[i])
//     }
//     return cnt
// }
// console.log(arrayValuesTypes([1, 2,
// "null"
// , []]));




//task10
// function wordLengths(num) {
//     let cnt=[]
//     for (let i = 0; i < num.length; i++) {
//         cnt.push(num[i].length)
//     }
//     return cnt
// }
// console.log(wordLengths(["hello"
// ,
// "world"]));



//task11
// function checkSquareAndCube(num) {
//     return Math.sqrt(arr[0])==Math.cbrt(arr[1])
// }
// console.log(checkSquareAndCube([4, 8]));
