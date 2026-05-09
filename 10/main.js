//task1
// function mult(a, cnt = 0, i = 1) {
//     if (i > 10) {
//         return cnt
//     }
//     cnt += a * i
//     return mult(a,cnt,i+=1)
// }
// console.log(mult(1));





//task2
// function gcd(a, b, i = a) {
//     if (a % i == 0 && b % i == 0) {
//         return i
//     }
//     return gcd(a, b,i-=1)
// }
// console.log(gcd(12,8));



//task3
// function even(a, i = 0) {
//     if (i == 1) {
//         return a % 2 == 0
//     }
//     return even(a,i+=1)
// }
// console.log(even(21));




//task4
// function double(num) {
//     if (num == 1 || num == 0) {
//         return 1
//     }
//     return num * double(num -= 2)
// }
// console.log(double(8));

//task5

// function pow(a, b) {
//     if (b == 0) {
//         return 1
//     }
//     return a * pow(a, b -= 1)
// }
// console.log();


//task6
// function rev(res) {
//     let cnt = ""
//     for (let i = res.length - 1; i >= 0; i--) {
//         if (res[i] == res[i].toUpperCase()) {
//             cnt += res[i].toLowerCase()
//         }
//         else {
//             cnt += res[i].toUpperCase()
//         }
//     }
// }
// console.log(rev("helLO"));



//task7
// function textr(str) {
//     let res=""
//     for (let i = 0; i < str.length; i++) {
//         if (!res.includes(str[i])) {
//             res+=str[i]
//         } 
//     }
//     return res
// }

// console.log(textr("aaaa"));




//task8
// function textx(txt) {
//     let cnt = 0
//     for (let i = 1; i <= txt; i++) {
//         cnt += Math.pow(i, 3)
//     }
//     return cnt
// }
// console.log(textx(9));



//task9
// function fact(num) {
//     let cnt=1
//     for (let i = 1; i <=num; i++) {
//         let cnt2=1
//         for (let j = 1; j <=i; j++) {
//             cnt2*=j
//         }
//         cnt*=cnt2
//     }
//     return cnt
// }
// console.log(fact(4));


