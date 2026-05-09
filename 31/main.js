//task4
// function uniqueArr(arr) {
//     let cnt = []
//     for (let i = 0; i < arr.length; i++) {
//         if (!cnt.includes(arr[i])) {
//             if (arr[i] > 0) {
//                 cnt.push(arr[i])
//             }
//         }
//     }
//     return cnt
// }
// console.log(uniqueArr([-5, 1, -7, -5, -2, 3, 3, -5, -1, -1]));


//task1
// function isEqual(arr) {
//     let cnt = 0
//     for (let i = 0; i < arr.length; Math.floor(i / 10)) {
//         cnt += i % 10
//         if (arr[0] == arr[1]) {
//             return true
//         }
//         else {
//             return false
//         }
//     }
// }
// console.log(isEqual([105, 204]));


//task5
// function objSumNum(arr) {
//     let cnt = 0
//     for (const key in arr) {
//         if (typeof arr[key] == "number") {
//             cnt += arr[key]
//         }
//     }
//     return cnt
// }
// console.log(objSumNum({a: "dsadsa", b: 123, с: 345}));



//task6
// function objConcateStirng(arr) {
//     let cnt = ""
//     for (const key in arr) {
//         if (typeof arr[key] == "string") {
//             cnt += arr[key]
//         }
//     }
//     return cnt
// }
// console.log(objConcateStirng({a: "dsdsd", b: 4, c: 5, d:5}));


//task2
// function secret(str) {
//     let ss = str.replaceAll(".", " ")
//     let dd = ss.replaceAll("p", "")
//     return `<p class="${dd}"></p>`
// }
// console.log(secret("p.one.two.three"));
// console.log(secret("p.one"));



//task10
// function createCensor(arr) {
//     return (arr1) => {
//         if (arr1.includes(arr)) {
//             return arr1.replaceAll("bad", "***")
//         }
//     }
// }
// let censor = createCensor("bad");
// console.log(censor("This is a bad day"));


//task7
// function longestTime(a, b, c) {
//     let d = a * 3600
//     let m = b * 60
//     let cc = c
//     if (d > m && d > cc) {
//         return d / 3600
//     }
//     return m / 60
// }
// console.log(longestTime(1, 60, 3598));
// console.log(longestTime(2, 300, 15000));


// function fibonachiNum(arr) {
//     let a = 0
//     let b = 1
//     let res = 0
//     for (let i = 0; i < arr.length; i++) {
//         a = b
//         b = a
//         res = b
//     }
// }
// console.log(fibonachiNum(8));