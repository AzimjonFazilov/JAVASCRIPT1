//task1
// function find(arr) {
//     let count = 0
//     for (const el of arr) {
//         let cnt=0
//         for (let i = 1; i <= el; i++) {
//             if (el % i == 0) {
//                 cnt++
//             }
//         }
//         if (cnt <= 2) {
//             count++
//         }
//     }
//     return count
// }
// console.log(find([2, 3, 4, 5, 9, 11]));




//task2
// function find(arr) {
//     return Math.max(...arr) - Math.min(...arr)
// }
// console.log(find([10, 2, 8, 15]
// ));



//task3
// function find(arr) {
//     return arr.split("").map((e, i) => {
//         if (i % 2 != 0) {
//             return e.toUpperCase()
//         }
//         return e
//     }).join("")
// }
// console.log(find( "javascript"));


//task4
// function find(arr) {
//     let empty = []
//     for (const e of arr) {
//         if (empty.includes(e) == false) {
//             empty.push(e)
//         }
//     }
//     return empty.join("")
// }
// console.log(find("programming"));



//task5
// function find(arr) {
//     let res = 0
//     for (const e of arr) {
//         let cnt = 0
//         for (const el of arr) {
//             if (e == el) {
//                 cnt++
//             }
//             if (cnt == 1) {
//                 res += e
//             }
//         }
//     }
//     return res
// }
// console.log(find([1, 2, 2, 3, 4, 4, 5]));



//task6
// function find(num, num1) {
//     let empty = []
//     for (let i = 1; i <= num1; i++) {
//         empty.push(num * i)
//     }
//     return empty
// }
// console.log(find(7, 5)
// );


//task7
// function find(obj) {
//     let newObj = {}
//     for (const key of obj) {
//         newObj[obj[key]] = key
//     }
//     return newObj
// }
// console.log(find({a:1, b:2, c:3}
// ));



//task8
// function average(arr) {
//     let av = arr.reduce((a, b) => a + b.score, 0) / arr.length
//     let avv = arr.toSorted((a, b) => b.score - a.score)
//     return { highest: avv[0].score, lowest: avv[arr.length - 1].score, average: av }
// }
// console.log(average([{ name: 'Alex'
// , score: 80 }, { name: 'Emily'
// , score: 95 },
// { name: 'Charlie'
// , score: 88 }]));
