//task1
// function num(a,b,c) {
//     if(a>b || a>c){
//         return a
//     }
//     else if (b>a || b>c) {
//         return b
//     } else {
//         return c
//     }

// }
// console.log(num(5, 12, 9));



// task2
// function num(a) {
//     let cnt = 1
//     for (let i = 1; i <= a; i++) {
//         if (a == 0) {
//             return a;
//         }
//         cnt *= i
//     }
//     return cnt
// }
// console.log(num(1));


//task3
// function revver(a)
// {
//   let rev = 0;
//   for (let i = a; i >0;i= Math.floor(i /10)){
//     rev =rev*10+(i%10)
//   }
//   return rev
// }
// console.log(revver(12030));




//task4
// function isPrime(n) {
//     if (n <= 1) {
//         return false;
//     }

//     for (let i = 2; i * i <= n; i++) {
//         if (n % i === 0) return false;
//     }
//     return true;
// }
// console.log(isPrime(4));






//Task 5
// function pow(a, b)
// {
//   let pow = a ** b
//   return pow
// }
// console.log(pow(2,3));



//task6
// function number(n) {
//     let a=0
//     let b=1
//     for (let i = 2; i <= n; i++) {
//         let result = a + b
//         a = b
//         b=result
//     }
//     return b
// }
// console.log(number(8));


//task7
// function sumDigits(n) {
//     n = Math.abs(n);
//     let sum = 0;

//     for (; n > 0; n = Math.floor(n / 10)) {
//         sum += n % 10;
//     }
//     return sum;
// }
// console.log(sumDigits(123));




//task8
