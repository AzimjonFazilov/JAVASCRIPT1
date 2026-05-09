//task1
// function shiftToLeft(x, n) {
//     if (n === 0) {
//         return x;
//     }
//     return shiftToLeft(x * 2, n - 1);
// }
// console.log(shiftToLeft(5, 2));


//task3
// function makePlusFunction(baseNumber) {
//     return function (newNumber) {
//         return baseNumber + newNumber;
//     };
// }
// let plusFive = makePlusFunction(5);
// console.log(plusFive(2)); 
// console.log(plusFive(2)); 


//task4
// function fibonacci(n) {
//     if (n === 0) {
//         return 0;
//     }
//     if (n === 1) 
//         {
//             return 1;
//         }
//     return fibonacci(n - 1) + fibonacci(n - 2);
// }
// console.log(fibonacci(6));



//task6
// function gcd(a, b,i=a) {
//    if (a%i==0 && b%i==0) {
//     return i
//    }
//    return gcd(a,b,i-=1)
// }
// console.log(gcd(48,6));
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


//task7
// function first(n) {
//     return function (x = 1) {
//         return x * n;
//     };
// }
// let firstFunc = first(10);
// console.log(firstFunc(20));






//task9
// function pow(a, b) {
//     if (b == 1) {
//         return a
//     }
//     if (a == 0) {
//         return 0
//     }
//     if (b == 0) {
//         return 1
//     }
//     if (b<0) {
//         return 1/a
//     }
//     return a * pow(a, b - 1)
// }
// console.log(pow(2,2));
