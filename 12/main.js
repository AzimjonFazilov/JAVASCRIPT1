//task1
// function find(str) {
//     let cnt=""
//     for (let i = 0; i < str.length; i++) {
//         if (i%2!=0) {
//             cnt+=str[i].toUpperCase()
//         }
//         else{
//             cnt+=str[i]
//         }
//     }
//     return cnt
// }
// console.log(find("azim"));




//task2
// function find(str) {
//     let cnt = ""
//     for (let i of str) {
//         1rox
//         if (cnt.includes(i) == false) {
//             cnt += i
//         }
//         2rox
//         if (!cnt.includes(i)) {
//             cnt += i
//         }
//     }
//     return cnt
// }
// console.log(find("azzzolllm"));



//task3
// function numbling(str) {
//     let cnt = ""
//     for (let i = 0; i < str.length; i++) {
//         cnt += "-" + str[i].repeat(i + 1)
//     }
//     let res = cnt.replace("-", "")
//     let spl = res.split("-")
//     let txt=""
//     for (let i = 0; i < spl.length; i++) {
//         txt+="-"+spl[i][0].toUpperCase()+spl[i].slice(1)
//     }
//     return txt.replace("-","")
// }
// console.log(numbling("mom"));



//task4
// function find(str) {
//     let spl = str.split(" ")
//     let cnt = " "
//     for (let i = 0; i < spl.length; i++) {
//         cnt += spl[i].split("").reverse().join("") + " "
//     }
//     return cnt
// }
// console.log(find("Javascript is fun"));


//task5
// function find(a, b) {
//     let cnt = 0
//     for (let i = a; i <= b; i++) {
//         if (i.toString().includes(a.toString())) {
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(find(3,30));



//task6
// function sum(a,b) {
//     return (c,d)=>
//     {
//         return a+b+c+d
//     }
// }
// let res=sum(50,60)
// console.log(res(100,200));


//task7
// function add(str) {
//     return (txt) => {
//         return txt + str
//     }
// }
// let sum = add("ly")
// console.log(sum("total"));



//task8
// function numm(num1) {
//     return (num2) => {
//         return (num3) => {
//             return (num4) => {
//                 return (num5) => {
//                     return (num6) => {
//                         let res = 0
//                         if (num1 != undefined) {
//                             res += num1
//                         }
//                         if (num2 != undefined) {
//                             res += num2
//                         }
//                         if (num3 != undefined) {
//                             res += num3
//                         }
//                         if (num4 != undefined) {
//                             res += num4
//                         }
//                         if (num5 != undefined) {
//                             res += num5
//                         }
//                         if (num6 != undefined) {
//                             res += num6
//                         }
//                         return res
//                     }
//                 }
//             }
//         }
//     }
// }
// console.log(numm(2)(3)(4)()()(6));



//task9
// function addFive(num) {
//     return (num2) => {
//         num += num2
//         return num
//     }
// }
// let incrementBy = addFive(5)
// console.log(incrementBy(10));
// console.log(incrementBy(10));
// console.log(incrementBy(10));
// console.log(incrementBy(10));
// console.log(incrementBy(10));
// console.log(incrementBy(10));
// console.log(incrementBy(10));




//task10
// function limitCalls(num) {
//     let cnt = 0
//     return () => {
//         cnt++
//         if (cnt > num) {
//             return "вызов не происходит"
//         }
//         return cnt
//     }
// }
// let limitedFunc=limitCalls(4)
// console.log(limitedFunc());
// console.log(limitedFunc());
// console.log(limitedFunc());
// console.log(limitedFunc());
// console.log(limitedFunc());





//task11
function limitCalls( ) {
    let cnt = 0
    return () => {
        cnt++
        return cnt
    }
}
let limitedFunc=limitCalls()
console.log(limitedFunc());
console.log(limitedFunc());
console.log(limitedFunc());
console.log(limitedFunc());

