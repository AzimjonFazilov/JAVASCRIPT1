//task1
// function modeArray(arr) {
//     let max = 0
//     let num = 0
//     for (let i of arr) {
//         let cnt = 0
//         for (let j of arr) {
//             if (i == j) {
//                 cnt++
//             }
//             if (cnt > max) {
//                 max = cnt
//                 num=i
//             }
//         }
//     }
//     return num
// }
// console.log(modeArray([7, 13, 2, 6, 4, 2])
// );




//task2
// function factionNumArray(arr) {
//     let empty = []
//     for (const i of arr) {
//         let cnt = 1
//         for (let j = 1; j <= i; j++) {
//             cnt *= j
//         }
//         empty.push(cnt)
//     }
//     return empty
// }
// console.log(factionNumArray([1, 2, 3, 4, 5]));



//task3
// function myFuncLength(aar) {
//     let cnt = 0
//     for (let i = 0; i < aar.length; i++) {
//         cnt++
//     }
//     return cnt
// }
// console.log(myFuncLength([0, 0, 0]));




//task4
// function alphabetIndex(str) {
//     let filteredStr = str.replaceAll(",", "")
//     let lower = filteredStr.toLowerCase()
//     let alphabet = "abcdefghijklmnopqrstuvyxyz"
//     let empty=[]
//     for (const i of lower) {
//         empty.push(alphabet.indexOf(i)+1)
//     }
//     return empty
// }
// console.log(alphabetIndex("abs"));



//task5
// function moder(arr) {
//     let max=0
//     let min=0
//     for (const i of arr) {
//         let cnt=0
//         for (const j of arr) {
//             if (i==j) {
//                 cnt++
//             }
//             if (cnt>max) {
//                 max=cnt
//                 num=i
//             }
//         }
//     }
//     return num
// }
