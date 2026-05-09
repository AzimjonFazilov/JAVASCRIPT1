// function length(txt, i = txt.length, cnt = 0) {
//     if (i == 0) {
//         return cnt
//     } 
//     cnt ++
//     return length(txt,i-=1,cnt)
// }
// console.log(length("salom"));


//task2
// function sum(a) {
//     if (a == 0) {
//         return a;
//     }
//     return a + sum(a - 1)
// }
// console.log(sum(5))


//task3
// function sum(a) {
//     if (a == 0) {
//         return a;
//     }
//     return a + sum(a -1)
// }
// console.log(sum(12))



//task4
// function sum(num, cnt = 0) {
//     if (num <= 0) {
//         return cnt
//     }
//     cnt += num
//     return sum(num -= 1, cnt)
// }
// console.log(sum(5));




//task4
// function sum(num, cnt = 0) {
//     if (num <= 0) {
//         return cnt
//     }
//     cnt += num
//     return sum(num -= 1, cnt)
// }
// console.log(sum(4));





// function sum(num, cnt = 0,i=1) {
//     if (num == 0) {
//         return cnt
//     }
//     cnt += num+i
//     return sum(num -= 1, cnt)
// }
// console.log(sum(5));



// function repetition(str, a, cnt = "") {
//     if (a <= 0) {
//         return cnt
//     }
//     cnt+=str
//     return repetition(a -= 1, cnt, str)
// }
// console.log(repetition("ab", 3));



//task4
// function sum(num, cnt = 1) {
//     if (num <= 0) {
//         return cnt
//     }
//     cnt *= num
//     return sum(num -= 2, cnt)
// }
// console.log(sum(2));


// function sum(num, cnt = 0, i = 1) {
//     if (i <= 10) {   
//         return cnt
//     }
//     cnt += i * num
//     return sum(i += 1, cnt, num)
// }
// console.log(sum(1));


//task4
// function sum(num, cnt = 1) {
//     if (num <= 0) {
//         return cnt
//     }
//     cnt *= num
//     return sum(num -= 2, cnt)
// }
// console.log(sum(14));




//task5
// function collab(num, cnt = 0) {
//     if (num % 2 == 0) {
//         num = num / 2
//         cnt++
//     }
//     else {
//         num = num * 3 + 1
//     } 
//     if (num == 1) {
//     return cnt
//     }
//     return collab(num,cnt)
// }
// console.log(collab(10));







