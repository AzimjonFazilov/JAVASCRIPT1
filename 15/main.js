//task1
// function gcd(num) {
//     return (num1) => {
//         return num + num1
//     }
// }
// let str = gcd("https://somon.tj")
// console.log(str("/news"));


//task2
// function gcd(a) {
//     let cnt = a
//     return (b) => {
//         cnt += b
//         return cnt
//     }
// }
// let str = gcd("Start:")
// console.log(str("Hello"));
// console.log(str("Word"));



//task3
// function gcd(num) {
//     return (num1) => {
//         let cnt = num1.split(" ")
//         for (let i = 0; i < cnt.length; i++) {
//             if (cnt[i].toLowerCase() == num) {
//                 cnt[i] ="***"
//             }
//         }
//         return cnt
//     }
// }
// let str = gcd("bad")
// console.log(str("nel bAd"));


//task4
// function gcd(num) {
//     return (num1) => {
//         return `<${num}>${num1}/<${num}>`
//     }
// }
// let str=gcd("b")
// console.log(str("usuf"));



//task6
// function gcd(a, b) {
//     return (num) => {
//        return num + a.repeat(b)
//     }
// }
// let str = gcd(".",3)
// console.log(str("Loading"));



//task7
// function gcd(a, b) {
//     return (num) => {
//        return num + a.repeat(b);
//     }
// }
// let str = gcd(".",5)
// console.log(str("Loading"));



//tsk8
// function gcd(a) {
//     return (b) => {
//         if (b.includes(a)) {
//             return b
//         }
//             return a+b
//     }
// }
// let str=gcd("http://")
// console.log(str("http://Google.com."));






//task10
// function gcd(num) {
//     return (num1) => {
//       return  num1.split(" ").join(num)
//     }
// }
// let str=gcd("_")
// console.log(str("Hello Why jfjj"));







//task11
// function gcd(str) {
//     let cnt = -1
//     return () => {
//         cnt++
//         return str[cnt]
//     }
// }
// let ter = gcd("Hidden")
// console.log(ter());
// console.log(ter());
// console.log(ter());
// console.log(ter());
// console.log(ter());
// console.log(ter());
// console.log(ter());





//task12
// function gcd(num) {
//     return (num1) => {
//         return num1.repeat(num)
//     }
// }
// let str = gcd(3)
// console.log(str("go"));


//task13
// function gcd(num) {
//     return (num1) => {
//         return num + "," + " " + num1
//     }
// }
// let str = gcd("Good Morning")
// console.log(str("Ali"));




//task14
// function gcd(num1, num2) {
//     let str = true
//     return () => {
//         return str ? (str = false, num1) : (str = true, num2)
//     }
// }
// let str=gcd("ON","OFF")
// console.log(str());
// console.log(str());
// console.log(str());
// console.log(str());
// console.log(str());
// console.log(str());
// console.log(str());
// console.log(str());
// console.log(str());





