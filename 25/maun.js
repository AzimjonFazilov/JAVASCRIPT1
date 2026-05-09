//task1
// function getFirstValue(arr) {
//     return arr.at(0)
// }
// console.log(getFirstValue([1, 2, 3]));




//task2
// function makePair(a,b) {
//     return [a,b]
// }
// console.log(makePair(1, 2));


//task3
// function reverse(arr) {
//     return arr.reverse()
// }
// console.log(reverse([1, 2, 3, 4]));


//task4
// function getFirstValue(arr) {
//     return arr.map((i) =>i=i+1)
// }
// console.log(getFirstValue([1, 2, 3]));



//task5
// function getLastItem(arr) {
//     return arr.at(-1)
// }
// console.log(getLastItem([1, 2, 3]));


//task6
// function arrayToString(arr) {
//     let cnt = ""
//     arr.forEach((e) => {
//         cnt += e
//     });
//     return cnt
// }
// console.log(arrayToString([1, 2, 3, 4, 5, 6])
// );




//task7
// function search(arr,arr1) {
//    return  arr.indexOf(arr1)
// }
// console.log(search([1, 5, 3], 5));



//task8
// function findIndex(arr,arr1) {
//    return  arr.indexOf(arr1)
// }
// console.log(findIndex(["hi", "edabit", "fgh", "abc"], "fgh"));



//task9
// function concat(a,b) {
//     return a.concat(b)
// }
// console.log(concat([1, 3, 5], [2, 6, 8]));



//task10
// function toNumberArray(arr) {
//     return arr.map(i => Number(i));
// }
// console.log(toNumberArray(["9.4", "4.2"])
// );



//task11
// function valueAt(a, b) {
//    return a[Math.floor(b)]
// }
// console.log(valueAt([1, 2, 3, 4, 5, 6], 10 / 2)
// );




//task12
// function check(arr, arr1) {
//     return arr.includes(arr1)
// }
// console.log(check([1, 2, 3, 4, 5], 3)
// );



//task13
// function sumArray(arr) {
//     let cnt=0
//     arr.forEach((e) => {
//         cnt+=e
//     });
//     return cnt
// }
// console.log(sumArray([1, 2, 3, 4, 5]));




//task14
// function arrayToString(arr) {
//     return arr.map((e) => {
//         return e.toString()
//     })
// }
// console.log(arrayToString([1, 2, 3, 4, 5, 6])
// );


//task15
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



//task16
// function toNumberArray(arr) {
//     return arr.map(i => typeof(i));
// }
// console.log(toNumberArray(["9.4", "4.2"])
// );




//task17
// function wordLengths(arr) {
//     return arr.map(e => e.length);
// }
// console.log(wordLengths(["hello", "world"])
// );




//task18
// function checkSquareAndCube(num) {
//     return Math.sqrt(arr[0])==Math.cbrt(arr[1])
// }
// console.log(checkSquareAndCube([4, 8]));




//task19
// function length(arr) {
//     let cnt=0
//     for (let i of arr) {
//         cnt++
//     }
//     return cnt
// }
// console.log(length("Hello World")
// );



//task20
// function getFilename(arr) {
//     let cnt=arr.split("/")
//     let cnt1=cnt.at(-1)
//     return cnt1
// }
// console.log(getFilename("C:/Projects/pil_tests/ascii/edabit.txt"));




//task21
// function halfQuarterEighth(arr) {
//     let cnt = arr / 2
//     let cnt1 = arr / 4
//     let cnt2 = arr / 8
//     return [cnt, cnt1, cnt2]
// }
// console.log(halfQuarterEighth(6));





//task22
// function invertArray(arr) {
//     return arr.map(e => -e)
// }
// console.log(invertArray([1, 2, 3, 4, 5])
// );




//task23
// function getMultipliedArr(words) {
//     return words.map((e, i) => e * 2)
// }
// console.log(getMultipliedArr([2, 5, 3]));




//task24
// function getSumOfItems(arr) {
//     let cnt = 0
//     arr.forEach((e) => {
//         cnt += e
//     });
// }
// console.log(getSumOfItems([2, 7, 4]));



//task25
// function forbiddenLetter(arr,arr1) {
//    return arr1.includes(arr)
// }
// console.log(forbiddenLetter("r", ["rock", "paper", "scissors"]));





//task26
// function reverse(arr) {
//     return arr.reverse()
// }
// console.log(reverse([1, 2, 3, 4]));



//task27
// function removeNegatives(arr) {
//     let cnt = 0
//     arr.forEach(e => {
//         if (e >= 5) {
//             cnt += e
//         }
//     });
//     return cnt
// }
// console.log(removeNegatives([-1, 2, 10, 4, 5]));


//task28
// function spaceMeOut(num) {
//    return num.split("").join(" ")
// }
// console.log(spaceMeOut("space"));



//task29
// function filterArray(arr) {
//     let cnt = []
//     arr.forEach(e => {
//         if (e >= 0) {
//             cnt.push(e)
//         }
//     });
//     return cnt
// }
// console.log(filterArray([1, 2, 3, "a", "b", 4]));




//task30
// function evenOrOdd(arr) {
//     return arr.map(e => e % 2 == 0 ? "even" : "odd");
// }
// console.log(evenOrOdd([1]));




//task31
// function gcd(num,num1) {
//     let cnt=[]
//     for (let i = num; i <= num1; i++) {
//         cnt.push(i)
//     }
//     return cnt
// }
// console.log(gcd(1,5));




//task32
// function skipTooMuchSugarDrinks(arr) {
//     let cnt = []
//     arr.forEach(e => {
//         if (e != "cola" && e != "fanta") {
//             cnt.push(e)
//         }
//     });
//     return cnt
// }
// console.log(skipTooMuchSugarDrinks(["fanta", "cola", "water"])
// );






//task33
// function invertArray(arr) {
//     return arr.map(e => e+1)
// }
// console.log(invertArray([1, 2, 3, 4, 5])
// );



//task34
// function integerBoolean(arr) {
//     if (arr == 0) {
//         return "false"
//     }
//     else {
//         return "true"
//     }
// }
// console.log(integerBoolean("000"));




//task35
// function cleanUpArray(arr) {
//    return arr.filter(e => e != 0)
// }
// console.log(cleanUpArray(["7","4","8"]));



//task36
// function gcd(arr,arr1) {
//     arr.sort((a,b)=>a-b)
//     if (arr==0) {
//         return []
//     }
//     return arr1.slice(-n)
// }
// console.log(gcd(2,[4,3,2,1]));



//task37
// function findFactors(num) {
//     let cnt = []
//     for (let i = 1; i <= num; i++) {
//         if (num % i === 0) {
//             cnt.push(i)
//         }
//     }
//     return cnt
// }
// console.log(findFactors(9)
// );




//task38




//task39
// function arrayLessThan100(arr) {
//     let cnt = 0
//     arr.forEach(element => {
//         cnt += element
//     });
//     return cnt <= 100 ? "false" : "true";
// }
// console.log(arrayLessThan100([5, 97]));




//task40
// function lastItem(arr) {
//     return arr.at(-1)
// }
// console.log(lastItem("The quick brown fox jumped over the lazy dog"));




//task41
// function outlierNumber(arr) {
//     let toq = []
//     let juft = []
//     arr.forEach((e) => {
//         if (e % 2 == 0) {
//             juft.push(e)
//         }
//         else{
//             toq.push(e)
//         }
//         if (juft.length>toq.length) {
//             return toq[0]
//         }
//     });
//     return juft[0]
// }
// console.log(outlierNumber([2, 3, 4]));





//task42
// function arraySum(nums) {
//     let sum = 0
//     for (let n of nums) {
//         if (n % 2 === 0) {
//             sum += n * n
//         }
//         else {
//             sum += Math.sqrt(n)
//         }
//     }
//     return Number(sum.toFixed(2))
// }
// console.log(arraySum([2, 4, 9]))




//task43
// function spellingstringPairs(arr) {
//     let empty = []
//     for (let i = 0; i < arr.length; i += 2) {
//         empty.push(arr.slice(0, i+2))
//     }
//     return empty
// }
// console.log(spellingstringPairs("mubashir")
// );





//task44
// function moveZeros(arr) {
//   let result = arr.filter(x => x !== 0)
//   let zeros = arr.filter(x => x === 0)
//   return result.concat(zeros)
// }
// console.log(moveZeros([1, 0, 1, 2, 0, 1, 3]));



//task45
// function cmsSelector(arr,arr1) {
//     return arr.filter(e=>e.toLowerCase().includes(arr1))
// }
// console.log(cmsSelector(["WordPress", "Joomla", "Drupal"], "w"));




//task46
// function evenLast(arr) {
//     if (arr.length === 0) {
//         return 0
//     }
//     let sum = 0
//     for (let i = 0; i < arr.length; i += 2) {
//         sum += arr[i]
//     }
//     return sum * arr[arr.length - 1]
// }
// console.log(evenLast([2, 3, 4, 5])
// );





//task47
// function unlucky13(arr) {
//   return arr.filter(n => n % 13 != 0)
// }
// console.log(unlucky13([53, 182, 435, 591, 637])
// );



//task48
// function divisible(arr) {
//     let sum = 0
//     let product = 1
//     for (let n of arr) {
//         sum += n
//         product *= n
//     }
//     return product % sum === 0
// }
// console.log(divisible([3, 2, 4, 2])
// );




//task49
// function findBob(names) {
//   return names.indexOf("Bob")
// }
// console.log(findBob(["Jimmy", "Layla", "James"]));




//task50
// function findLargestNum(arr) {
//     let max = arr[0]
//     for (let n of arr) {
//         if (n > max) {
//             max = n
//         }
//     }
//     return max
// }
// console.log(findLargestNum([4, 5, 1, 3]));





//task51
// function addEnding(arr, arr1) {
//     return arr.map(e => e + arr1)
// }
// console.log(addEnding(["clever", "meek", "hurried", "nice"], "ly"));



//task52
// function nextElement(arr) {
//     let ctn = arr[1] - arr[0]
//     return [...arr,arr.at(-1)+cnt]
// }
// console.log(nextElement([3, 5, 7, 9])
// );




//task53
// function getSequence(arr, arr1) {
//     let cnt = []
//     for (let i = arr; i <= arr1; i++) {
//         cnt.push(i)
//     }
//     return cnt
// }
// console.log(getSequence(1000, 1000));




//task54
// function isFourLetters(arr) {
//     return arr.filter(n => n.length <= 4)
// }
// console.log(isFourLetters(["Tomato", "Potato", "Pair"]));




//task55
// function difference(arr) {
//     let min = arr[0];
//     let max = arr[0];
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i]
//         }
//         if (arr[i] > max) {
//             max = arr[i]
//         }
//     }
//     return max - min
// }
// console.log(difference([10, 15, 20, 2, 10, 6]));




//task56
// function unlucky13(arr) {
//   return arr.filter(n => n % 2 == 0)
// }
// console.log(unlucky13([53, 182, 435, 591, 637])
// );



//task57
// function unlucky13(arr) {
//     return arr.map(n => n * arr.length)
// }
// console.log(unlucky13([53, 182, 435, 591, 637])
// );



//task58
// function removeNull(arr) {
//     let cnt = []
//     arr.forEach((e, i) => {
//         if (e !== null) {
//             cnt.push(e)
//         }
//     });
//     return cnt
// }
// console.log(removeNull(["a", null, "b", null]));



//task59
// function urdleJump(arr, arr1) {
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] > arr1) {
//             return false
//         }
//         else {
//             return true
//         }
//     }
// }
// console.log(urdleJump([5, 4, 5, 6], 10));




//task60
// function difference(arr) {
//     let min = arr[0]
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i]
//         }
//     }
//     return min
// }
// console.log(difference([10, 15, 20, 2,-1, 10, 6]));



//task61
// function firstLast(arr) {
//     let cnt = arr[0]
//     let cnt1 = arr.at(-1)
//     return [cnt, cnt1]
// }
// console.log(firstLast([5, 10, 15, 20, 25])
// );





//task62
// function getFillings(arr) {
//     return arr.slice(1, arr.length - 1)
// }
// console.log(getFillings(["bread", "ham", "cheese", "ham", "bread"]));




//task63
// function diffMaxMin(arr) {
//     let min = arr[0]
//     let max = arr[0]
//     for (let i = 1; i < arr.length; i++) {
//         if (arr[i] < min) {
//             min = arr[i]
//         }
//         if (arr[i] > max) {
//             max = arr[i]
//         }
//     }
//     return max - min
// }
// console.log(diffMaxMin([10, 4, 1, 4, -10, -50, 32, 21]));





//task64
// function countdown(n) {
//     let cnt = []
//     for (let i = n; i >= 0; i--) {
//         cnt.push(i)
//     }
//     return cnt
// }
// console.log(countdown(5));




//task65
// function convertCartesian(arr, arr1) {
//     let cnt = []
//     for (let i = 0; i < arr.length; i++) {
//         cnt.push([arr[i], arr1[i]])
//     }
//     return cnt
// }
// console.log(convertCartesian([1, 5, 3, 3, 4], [5, 8, 9, 1, 0]));





//task66
// function accepted(arr) {
//   return arr.filter(e => e[0] !== "C")
// }
// console.log(accepted(["Ducks", "Bears", "Cats"])
// );



//task67
// function convertCartesian(arr, arr1) {
//     let cnt = []
//     for (let i = 0; i < arr.length; i++) {
//         cnt.push([arr[i], arr1[i]])
//     }
//     return cnt
// }
// console.log(convertCartesian([1, 5, 3, 3, 4], [5, 8, 9, 1, 0]));




//task68
// function transform(arr) {
//     return arr.map(element => {
//         if (element % 2 == 0) {
//             return element - 1
//         } else {
//             return element + 1
//         }
//     });
// }
// console.log(transform([1, 2, 3, 4, 5]));




//task69
// function getDiscounts(arr, str) {
//     let num = str.replace("%", "")
//     let empty = []
//     arr.forEach((e, i) => {
//         empty.push(e * num / 100)
//     });
//     return empty
// }
// console.log(getDiscounts([2, 4, 6, 11],"50%"));






//task70
// function oddProduct(arr) {
//     let cnt = 1
//     arr.forEach((e) => {
//         if (e % 2 != 0) {
//             cnt *= e
//         }
//     });
//     return cnt
// }
// console.log(oddProduct([3, 4, 1, 1, 5]));






//task71
// function filterStateNames(arr, str) {
//     let empty = []
//     arr.forEach((e, i) => {
//         if (atr=="abb") {
//             if (e.length==2) {
//                 empty.push(e)
//             }
//         }
//         else{
//             if (e.length>2) {
//                 empty.push(e)
//             }
//         }
//     });
//     return empty
// }



//task72
// function returnOnlyInteger(arr) {
//     return arr.filter(e => e > 0)
// }
// console.log(returnOnlyInteger([9, 2, "space", "car", "lion", 16]));







//task73
// function existsHigher(arr, arr1) {
//     return arr.includes(arr1)
// }
// console.log(existsHigher([5, 3, 15, 22, 4], 10));





//task74
// function filterDigitLength(arr, arr1) {
//     return arr.filter(num => num.toString().length === arr1)
// }
// console.log(filterDigitLength([88, 232, 4, 9721, 555], 3));




//task75
// function getExtension(files) {
//     return files.map(file => file.split('.').pop())
// }
// console.log(getExtension(["code.html", "code.css"]));




//task76
// function minimumRemovals(arr) {
//     cnt = 0
//     arr.forEach((e) => {
//         if (e % 2 == 0) {
//             cnt++
//         }
//         if (e > 0) {
//             return 1
//         }
//         else {
//             return 0
//         }
//     });
// }
// console.log(minimumRemovals([1, 2, 3, 4, 5]));



//task77





//task78
// function sortByLength(arr) {
//     return arr.sort((a, b) => a.length - b.length)
// }
// console.log(sortByLength(["a", "ccc", "dddd", "bb"]));




//task79
// function spelling(arr) {
//     let empty = []
//     for (let i = 1; i <= arr.length; i++) {
//         empty.push(arr.slice(0, i))
//     }
//     return empty
// }
// console.log(spelling("bee"));





//task80
// function charIndex(atr, char) {
//     let empty = []
//     for (let i = 0; i < atr.length; i++) {
//         if (atr[i] == char) {
//             empty.push(i)
//         }
//     }
//     return [empty.at(0), empty.at(-1)]
// }
// console.log(charIndex("hello", "l"));
