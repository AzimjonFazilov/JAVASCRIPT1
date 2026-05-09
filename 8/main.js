//task1
// function find(str) {
//     let txt = str.replaceAll(",","")
//     let cnt = 1
//     let tonumber = Number(txt)
//     for (let i = tonumber; i > 0; i = Math.floor(i / 10)) {
//         cnt *= i % 10
//     }
//     return cnt
// }
// console.log(find("1,2,3,4"));




//task2
// function numberSyllables(txt) {
//     let cnt = 1
//     for (let i = txt.length - 1; i >= 0; i--) {
//         if (txt[i] == "-") {
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(numberSyllables("beau-ti-ful"));





//task3
// function checkEnding(a,b) {
//     return `${b} , ${a}`
// }
// console.log(checkEnding("abc", "bc"));


//task4
// function hasSpace(txt) {
//     let cnt = 0
//     for (let i = txt.length - 1; i >= 0; i--) {
//         if (txt[i] == " ") {
//             cnt++
//         }
//     }
//     return cnt == 1 ? true : false
// }
// console.log(hasSpace("hello, word"));



//task5
// function helloName(a) {
//     let b = "Hello"
//     let c = b.concat(" ", a)
//     return c
// }
// console.log(helloName("Said"));



//task6
// function getMiddle(txt) {
//     if (txt.length % 2 == 0) {
//         return txt.slice(txt.length / 2 - 1, txt.length / 2 + 1)
//     }
//     else{
//         return txt.at(Math.ceil(txt.length/2))
//     }
// }
// console.log(getMiddle("txt"));

//task7
// function doubleLetter(word) {
//   for (let i = 0; i < word.length - 1; i++) {
//     if (word[i] === word[i + 1]) {
//       return true;
//     }
//   }
//   return false;
// }
// console.log(doubleLetter("loop"));




//task12
// function checkPalindrome(params) {
//     let cnt = ""
//     for (let i = 0; i < params.length - 1; i++) {
//         cnt += params[i]
//     }
//     return cnt == params ? "true" : "false"
// }
// console.log(checkPalindrome("mom"));


//task13
// function name(p, params) {
//     let cnt = ""
//     for (let i = 0; i < params.length; i++) {
//         if (params[i]==p){
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(name("a","edabit"));




//task14
// function capToFront(str) {
//     let Upper = ""
//     let Lower = ""
//     for (let i = 0;i < str.length; i++) {
//     if (str[i].toUpperCase()==str[i]) {
//         Upper+=str[i]
//     }
//     if (str[i].toLowerCase()==str[i]) {
//         Lower+=str[i]
//     }
//     }
//     return Upper+Lower
// }
// console.log(capToFront("hApPy"));



//task15
// function reverseAndNot(i) {
//   let s = String(i);
//   let rev = "";

//   for (let j = s.length - 1; j >= 0; j--) {
//     rev += s[j];
//   }

//   return Number(rev + s);
// }
// console.log(reverseAndNot(123));
