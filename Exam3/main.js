//task1
//правилно
// function stre(num) {
//     let even = 0
//     let odd = 0
//     let array = []
//     for (let i = 0; i < num.length; i++) {
//         if (num[i] % 2 == 0) {
//             even += num[i]
//         }
//         else {
//             odd += num[i]
//         }
//     }
//     array.push(even, odd)
//     return array
// }
// console.log(stre([0,0]));







//task2Find max and min
// function maxmin(num) {
//     let min=num[0]
//     let max=num[0]
//     let cnt=[]
//     for (let i = 0; i < num.length; i++) {
//         if (num[i]>max) {
//             max=num[i]
//         }
//         else{
//             min=num[i]
//         }
//     }
//     cnt.push(max,min)
//     return cnt
// }
// console.log(maxmin([7]));








//taskRemoveDuplicates
// function removeDuplicates(num) {
//     let cnt = []
//     for (let i = 0; i < num.length; i++) {
//         if (cnt.includes(num[i]) == false) {
//             cnt.push(num[i])
//         }
//     }`
//     return cnt
// }
// console.log(removeDuplicates([1, 2, 3, 4, 5, 5, 2, 3]));


//task3
//правилно
// function remove(a) {
//     return (b) => {
//         return a+b
//     }
// }
// let add5 = remove(5)
// console.log(add5(10));
// console.log(add5(3));


//task14
//правилно
// function rever(num) {
//     return (num1)=>{
//         return num===num1
//     }
// }
// let login=rever("1234")
// console.log(login("1111"));
// console.log(login("1234"));






//task13
//правилно
// function reverserver(str) {
//     return str.split(" ").reverse().join(" ").trim()
// }
// console.log(reverserver("   hello world    "));




//task Counter
//правилно
// function marketing() {
//     let cnt = 0
//     return () => {
//         cnt++
//         return cnt
//     }
// }
// let c=marketing()
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());





//task Toogle state
//правилно
// function todle() {
//     let cnt = -1
//     return () => {
//         cnt++
//         if (cnt % 2 == 0) {
//             return "true"
//         }
//         return "false"
//     }
// }
// let t = todle()
// console.log(t());
// console.log(t());
// console.log(t());
// console.log(t());




//taskFilter factory
// function filterFActory(num) {
//     return (num1)=>{
//         let cnt=[]
//         for (let i = 0; i < num.length; i++) {
//             if (num[i]>=num1) {
//                 cnt.push(num[i])
//             }
//         }
//         return cnt
//     }
// }
// let f=filterFActory([5,10,15,20])
// console.log(f(20));
