
//task1\\
// function getFirstValue(arr) {
//     return arr.map((e,i) =>arr[0])
// }
// console.log(getFirstValue([1, 2, 3]));



//task2\\
// function getFirstValue(arr) {
//     return arr.map((e,i) =>[e])
// }
// console.log(getFirstValue([1, 2, 3]));



//task3\\
// function reverse(arr) {
//   let result = [];

//   arr.forEach(i => {
//     result.unshift(i);
//   });

//   return result;
// }
// console.log(reverse([1, 2, 3, 4]));



//task4\\
// function getFirstValue(arr) {
//     return arr.map((i) =>i=i+1)
// }
// console.log(getFirstValue([1, 2, 3]));


//task5\\
// function getFirstValue(arr) {
//     return arr.map((i => i)).at(-1)
// }
// console.log(getFirstValue([1, 2, 3]));




//task6\\
// function check(arr, arr1) {
//     arr.forEach((e, i) => {
//         return arr.includes(arr1);
//     });
// }
// console.log(check([1, 2, 3, 4, 5], 3)
// );




//task7\\
// function findIndex(arr, value) {
//     let index = -1;

//     arr.forEach((e, i) => {
//         if (e === value) {
//             index = i;
//         }
//     });

//     return index;
// }
// console.log(findIndex(["hi", "edabit", "fgh", "abc"], "fgh"));



//task8\\
// function toNumberArray(arr) {
//     return arr.map(i => Number(i));
// }
// console.log(toNumberArray(["9.4", "4.2"])
// );


//task9\\
// function sumEveryNth(arr, n) {
//     let sum = 0;
//     arr.forEach((i, e) => {
//         if ((i + 1) % n === 0) {
//             sum += i;
//         }
//     });

//     return sum;
// }
// console.log(sumEveryNth([4, 8, 6, 6, 7, 9, 3], 1));




//task20\\
// function searchIndex(arr, num) {
//     let index = [];
//     arr.forEach((e, i) => {
//         if (e.includes(num)) {
//             index.push(i);
//         }
//     });

//     return index;
// }
// console.log(searchIndex([[1, 2], [1, 2]], 2)
// );




//task21\\
// function wordLengths(words) {
//   return words.map((e,i) => e.length);
// }
// console.log(wordLengths(["hello"
// ,
// "world"])
// );



//task22\\
// function wordLengths(words) {
//   return words.map((e,i) => typeof e);
// }
// console.log(wordLengths([5,"world"]));




//task23\\
// function getMultipliedArr(words) {
//     return words.map((e, i) => e * 2);
// }
// console.log(getMultipliedArr([2, 5, 3]));



//task24\\
// function sumFive(array) {
//     let cnt = 0
//     array.forEach((e) => {
//         if (e >= 5) {
//             cnt += e
//         }
//     });
//     return cnt
// }
// console.log(sumFive([1, 5, 20, 30, 4, 9, 18]));



//task25\\
// function filterArray(arr) {
//   return arr.filter(i => typeof i === "number");
// }
// console.log(filterArray([1, 2, 3, "a", "b", 4]));



//task26\\
// function invertArray(arr) {
//   return arr.map(e => -e);
// }
// console.log(inFvertArray([1, 2, 3, 4, 5]));



//task27\\
// function checkSquareAndCube(num) {
//     return Math.sqrt(arr[0])==Math.cbrt(arr[1])
// }
// console.log(checkSquareAndCube([4, 8]));
///////////////////////////////////////////////////////////////
// function checkSquareAndCube(arr) {
//     return arr.map(e => Math.sqrt(e[0]) == Math.cbrt(e[1]));
// }
// console.log(checkSquareAndCube([4, 8]));





//task28\\
// function sumArray(array) {
//     let cnt=0
//     array.forEach(element => {
//         cnt+=element
//     });
//     return cnt
// }
// console.log(sumArray([1, 2, 3, 4, 5]));



//task29\\
// function filterFActory(num) {
//     return (num1) => {
//         let cnt = []
//         for (let i = 0; i < num.length; i++) {
//             if (num[i] >= num1) {
//                 cnt.push(num[i])
//             }
//         }
//         return cnt
//     }
// }
// let f = filterFActory([5, 10, 15, 20])
// console.log(f(20));


// function arrBetween(min, max, arr) {
//     let result = [];

//     arr.forEach(e => {
//         if (e >= min && e <= max) {
//             result.push(e);
//         }
//     });

//     return result;
// }
// console.log(arrBetween(3, 8, [1, 5, 95, 0, 4, 7])
// );



//task30\\
// function calculateAverage(num) {
//     let empty = []
//     let cnt = 0
//     for (let i = 0; i < num.length; i++) {
//         cnt += num[i]
//         empty = cnt / num.length
//     }
//     return empty
// }
// console.log(calculateAverage([2, 4, 6, 8, 10])
// );

// function calculateAverage(arr) {
//     let cnt = 0
//     let empty = []
//     arr.forEach(e => {
//         cnt += e
//         empty = cnt / arr.length
//     });
//     return empty
// }
// console.log(calculateAverage([2, 4, 6, 8, 10]));




//task31\\
// function removeNegatives(arr) {
//     let cnt = []
//     arr.forEach(e => {
//         if (e >= 0) {
//             cnt.push(e)
//         }
//     });
//     return cnt
// }
// console.log(removeNegatives([-1, 2, -3, 4, -5]));




//task32\\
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


// function removeDuplicates(arr) {
//     let cnt=[]
//     arr.forEach(i => {
//         if (cnt.includes(i)==false) {
//             cnt.push(i)
//         }
//     });
//     return cnt
// }
// console.log(removeDuplicates([1, 2, 2, 3, 4, 4])
// );





//task33\\
// function findIndex(arr, arr1) {
//   return arr.indexOf(arr1);
// }
// console.log(findIndex([1, 2, 3], 2));

// function findIndex(arr, value) {
//   let result = -1;

//   arr.forEach((e, i) => {
//     if (e === value) {
//       result = i;
//     }
//   });

//   return result;
// }
// console.log(findIndex([1, 2, 3], 4));





//task34\\
// function invertArray(arr) {
//   return arr[0]
// }
// console.log(invertArray([1, 2, 3, 4, 5]));




//task35\\
// function invertArray(arr) {
//   return arr.reverse()
// }
// console.log(invertArray([1, 2, 3, 4, 5]));




//task36\\
// function invertArray(arr) {
//   return arr.map(e => e+1);
// }
// console.log(invertArray([1, 2, 3, 4, 5]));



//task37\\
// function getLastItem(arr) {
//   return  arr.at(-1)
// }
// console.log(getLastItem([1, 2, 3])
// );




//task37\\
// function findIndex(arr, value) {
//   arr.forEach((e, i) => {
//     if (e == value) {
//       return true;
//     }
//   });

//   return false;
// }
// console.log(findIndex([1, 2, 4], 4));




//task38\\
// function gcd(arr,arr1) {
//   return arr.concat(arr1)
// }
// console.log(gcd([1,23,3],[1,2,3]));



//task5\\
// function findIndex(a,b) {
//     return a.indexOf(b)
// }
// console.log(findIndex(["hi", "edabit", "fgh", "abc"], "fgh")
// );



// function sumOfCubes(arr) {
//     let cnt=0
//     arr.forEach(element => {
//        cnt+=element**3
//     });
//     return cnt
// }
// console.log(sumOfCubes([1, 5, 9]));





// function gcd(num,num1) {
//     let cnt=[]
//     for (let i = num; i <= num1; i++) {
//         cnt.push(i)
//     }
//     return cnt
// }
// console.log(gcd(1,5));
