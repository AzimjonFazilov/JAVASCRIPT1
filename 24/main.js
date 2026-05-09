// //task1\\
// function getDiscounts(arr,str) {
//     let num=str.replace("%","")
//     let empty=[]
//     arr.forEach((e,i) => {
//         empty.push(e*num/100)
//     });
//     return empty
// }
// console.log(getDiscounts([2, 4, 6, 11],
// "50%"));




//task2\\
// function transform(arr) {
//     return arr.map((e) => {
//         if (e % 2 == 0) {
//             return e - 1
//         }
//         else {
//            return e + 1
//         }
//     })
// }
// console.log(transform([1, 2, 3, 4, 5])
// );




//task3\\
// function find(arr) {
//     let max = Math.max(...arr)
//     let max2 = -999999
//     arr.forEach((e, i) => {
//         if (e < max && e > max2) {
//             max = e
//         }
//     });
//     return max
// }
// console.log(find([10,20,5,6,7]));



//task4\\
// function find(arr) {
//     let empty = []
//     arr.forEach((e) => {
//         if (empty.includes(e) == false && e % 2 == 0) {
//             empty.push(e)
//         }
//     });
//     return empty
// }
// console.log(find([1, 2, 2, 3, 3, 4, 5, 6]
// ));



//task5\\
// function findIndex(a,b) {
//     return a.indexOf(b)
// }
// console.log(findIndex(["hi", "edabit", "fgh", "abc"], "fgh")
// );
