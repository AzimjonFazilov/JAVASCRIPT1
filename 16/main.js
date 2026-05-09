//task1
// function rever(str, cnt = "", i = str.length - 1) {
//     if (i < 0) {
//         return cnt
//     }
//     cnt += str[i]
//     return rever(str,cnt,i-=1)
// }
// console.log(rever("log"));


//task2
// function rever(str, cnt = "", i = str.length - 1) {
//     if (i < 0) {
//         return cnt == str
//     }
//     cnt += str[i]
//     return rever(str, cnt, i -= 1)
// }
// console.log(rever("gog"));


//task3
// function rever(str, cnt = 0, i = 0) {
//     let vowels = "aeyoiuAEIUYO"
//     if (i >= str.length) {
//         return cnt
//     }
//     if (vowels.includes(str[i])) {
//         cnt++
//     }
//     return rever(str,cnt,i+=1)
// }
// console.log(rever("gogoojei"));



//task4
// function gcd(num, num1, i = 0, cnt = "") {
//     if (i == 1){
//         return cnt
//     }
//     cnt+=num.replaceAll(num1,"")
//     return gcd(num,num1,i+=1,cnt)
// }
// console.log(gcd("banan","a"));


//task5
// function gcd(str, i = str.length-1, cnt = 0) {
//     if (i < 0) {
//         return cnt
//     }
//     cnt++
//     return gcd(str, i -= 1, cnt)
// }
// console.log(gcd(""));



//task6
// function gcd(num, num1, i = 0, cnt = "") {
//     if (i == 1){
//         return cnt
//     }
//     cnt+=num.replaceAll(num1,"o")
//     return gcd(num,num1,i+=1,cnt)
// }
// console.log(gcd("banan","a"));




//task7
// function gcd(num,  i = 0, cnt = "") {
//     if (i == 1) {
//         return cnt
//     }
//     cnt += num.replaceAll("", "-")
//     return gcd(num, i += 1, cnt)
// }
// console.log(gcd("banan"));



//task8
