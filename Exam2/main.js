// task1
// function firstLast(a) {
//     let cnt = ""
//     for (let i = 0; i < a.length; i++) {
//         cnt = a[0] + a.at(-1)
//     }
//     return cnt
// }
// console.log(firstLast("ganesh"));


// task2
// function comp(a,b) {
//     if (a.length==b.length) {
//         return "true"
//     }
//     else{
//         return "false"
//     }
// }
// console.log(comp("ABc","DE"));



// task3
// function charCount(a, b) {
//     let cnt = 0
//     for (let i = 0; i < b.length; i++) {
//         if (b[i] == a) {
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(charCount("b", "big fat bubble"));



// task4
// function countVowels(str) {
//     let cnt=0
//     let vowels=["a","e","i","y","u","o","A","E","I","Y","U","O"]
//     for (let i = 0; i < str.length; i++) {
//        if (vowels.includes(str[i])) {
//         cnt++
//        }
//     }
//     return cnt
// }
// console.log(countVowels("Celebration"));


// task5
// function text(str, a, cnt = "", i = 0) {
//     if (i == a) {
//         return cnt
//     }
//     cnt += str
//     return text(str,a,cnt,i+=1)
// }
// console.log(text("ab",3));



// task6
// function text(str) {
//      if (str.LowerCase().includes("bomb")) {
//           return "Duck!!!"
//      }
//      else{
//           return "There is no bomb, relax."
//      }
// }
// console.log(text("Bomb"));




// task7
// function reverseCase(str) {
//     let upper=""
//     for (let i = 0; i < str.length; i++) {
//         if (str[i]==str[i].toLowerCase()) {
//             upper+=str[i].toUpperCase()
//         }
//         else{
//             upper+=str[i].toLowerCase()
//         }
//     }
//     return upper
// }
// console.log(reverseCase("Happy Birthday"));



// task8
// function indexShuffle(str) {
//      let cnt = ""
//      let odd = ""
//      for (let i = 0; i < str.length; i++) {
//           if (i % 2 == 0) {
//                cnt += str[i]
//           }
//           else if (i%2!=0) {
//                odd += str[i]
//           }
//      }
//      return cnt + odd
// }
// console.log(indexShuffle("abcd"));



// task9
// function multiSum(num) {
//     let sum = 0;
//     for (let i = 1; i <= 10; i++) {
//         sum += num * i;
//     }
//     return sum;
// }
// console.log(multiSum(1));

// function multiSum(num, cnt=0, i = 1) {
//     if (i > 10) {
//        return cnt
//     }
//     cnt += num * i
//     return multiSum(num, cnt, i += 1)
// }
// console.log(multiSum(1));