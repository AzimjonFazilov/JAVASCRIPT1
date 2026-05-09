//task1
// function hasProperty(obj, prop) {
//   for (let key in obj) {
//     if (key === prop) {
//       return true
//     }
//   }
//   return false
// }
// console.log(hasProperty({a: 1, b: 2},
// "b"));



//task2
// function objKV(obj) {
//     let res = {}
//     for (let k in obj)
//      res[obj[k]] = k
//     return res
// }
// console.log(objKV({ a: 1, b: 2 }))



//task3
// function pickKeys(obj, keys) {
//   let result = {}
//   for (let i = 0; i < keys.length; i++) {
//     let key = keys[i]
//     if (obj[key] !== undefined) {
//       result[key] = obj[key]
//     }
//   }
//   return result
// }
// console.log(pickKeys({a: 1, b: 2, c: 3}, ["a", "c"])
// );



//task4
// function doubleValues(obj) {
//     let result = {}
//     for (let key in obj) {
//         result[key] = obj[key] * 2
//     }

//     return result
// }
// console.log(doubleValues({ a: 1, b: 2 }));




//task5
// function filterTruthy(obj) {
//     let result = {}
//     for (let key in obj) {
//         if (obj[key]) {
//             result[key] = obj[key]
//         }
//     }
//     return result
// }
// console.log(filterTruthy({a: 1, b: 0, c: false, d: "hello"}));





//task6
// function mapValues(obj, obj1) {
//   let cnt = {}
//   for (let key in obj) {
//     cnt[key] = obj1(obj[key])
//   }
//   return cnt
// }
// console.log(mapValues({a: 1, b: 2}, x => x * 2)
// );


//task7
// function stringValues(obj) {
//     let cnt = {}
//     for (const key in obj) {
//         if (typeof obj[key] === "string") {
//             cnt[key] = obj[key]
//         }
//     }
//     return cnt
// }
// console.log(stringValues({a: 1, b: "hello", c: true, d: "world"})
// );



//task8
// function greaterThan(obj, obj1) {
//     let cnt = {}
//     for (const key in obj) {
//         if (obj[key] > obj1) {
//             cnt[key] = obj[key]
//         }
//     }
//     return cnt
// }
// console.log(greaterThan({a: 1, b: 2, c: 3, d: 4}, 2));


//task9
// function longestStringValue(obj) {
//     let cnt = ""
//     for (const key in obj) {
//         if (obj[key].length > cnt.length) {
//             cnt = obj[key]
//         }
//     }
//     return cnt
// }
// console.log(longestStringValue({a: "short", b: "longer", c: "longest"}));


//task10
// function keysWithValue(arr, arr1) {
//     let cnt = []
//     for (const key in arr) {
//         if (arr[key] === arr1) {
//             cnt.push(key)
//         }
//     }
//     return cnt
// }
// console.log(keysWithValue({a: 1, b: 2, c: 1, d: 4}, 1));


//task11
// function omitKey(arr, arr1) {
//     let cnt = {}
//     for (const key in arr) {
//         if (key !== arr1) {
//             cnt[key]=arr[key]
//         }
//     }
//     return cnt
// }
// console.log(omitKey({a: 1, b: 2, c: 3}, "b"));



//task12
// function omitKey(arr) {
//     let cnt = 0
//     for (const key in arr) {
//         cnt+=arr[key]
//     }
//     return cnt
// }
// console.log(omitKey({a: 1, b: 2, c: 3}));



//task13
// function toStringValues(obj) {
//     let cnt = {}
//     for (const key in obj) {
//         if (typeof obj[key] === "number") {
//             cnt[key] = String(obj[key])
//         }
//     }
//     return cnt
// }
// console.log(toStringValues({a: 1, b: 2, c: 3}));



//task14
// function reverseProperties(obj) {
//   let result = {}
//   let keys = Object.keys(obj).reverse()

//   for (let key of keys) {
//     result[key] = obj[key]
//   }

//   return result
// }
// console.log(reverseProperties({ a: 1, b: 2, c: 3 }));


//task15
// function sortKeysByValues(obj) {
//   let result = {};
//   let keys = Object.keys(obj).sort((a, b) => obj[a] - obj[b]);
//   for (let key of keys) {
//     result[key] = obj[key];
//   }
//   return result;
// }
// console.log(sortKeysByValues({a: 3, b: 1, c: 2})
// );



//task1
// function totalAmountAdjectives(obj) {
//     return Object.keys(obj).length
// }
// console.log(totalAmountAdjectives({ a: "moron" }));



//task2
// function nSidedShape(n) {
//   const shapes = {
//     1: "circle",
//     2: "digon",
//     3: "triangle",
//     4: "square",
//     5: "pentagon",
//     6: "hexagon",
//     7: "heptagon",
//     8: "octagon",
//     9: "nonagon",
//     10: "decagon"

//   }
//   return shapes[n]
// }
// console.log(nSidedShape(3));



//task3
// function isInRange(num1, num2) {
//     if (num1 >= num2.min && num1 <= num2.max) {
//         return true
//     }
//     return false
// }
// console.log(isInRange(4, { min: 0, max: 5 }));


//task4
// function find(obj) {
//     return `${obj["1"]} ${obj["2"]} ${obj["3"]} ${obj["2"]}`
// }
// console.log(find({ 1: "Mommy", 2: "please", 3: "help" }));


//task5
// function hasProperty(obj, prop) {
//   for (let key in obj) {
//     if (key === prop) {
//       return true
//     }
//   }
//   return false
// }
// console.log(hasProperty({a: 1, b: 2},
// "b"));


//task6
// function inkLevels(obj) {
//   return Math.min(...Object.values(obj));
// }
// console.log(inkLevels({"cyan": 23,"magenta": 12,"yellow": 10}));



//task7
// function find(obj) {
//     return Object.keys(obj).length==0
// }
// console.log(find({  })
// );




//task8
// function calculateDifference(obj, obj1) {
//   let cnt = 0
//   for (let key in obj) {
//     cnt = cnt + obj[key]
//   }
//   return cnt - obj1
// }
// console.log(calculateDifference({ skate: 10, painting: 20 }, 19)
// );


// function calculateDifference(obj1,limit) {
//     return Object.values(obj1).reduce((a,b)=>a+b,0)-limit
// }
// console.log(calculateDifference({ skate: 10, painting: 20 }, 19)
// );


//task9
// function maximumScore(arr) {
//     return arr.reduce((a, b) => a + b.score, 0)
// }
// console.log(maximumScore([
// { tile: "N", score: 1 }, { tile: "K", score: 5 },
// { tile: "Z", score: 10 }, { tile: "X", score: 8 }, { tile: "D", score: 2 },
// { tile: "A", score: 1 }, { tile: "E", score: 1 }
// ])
// );



//task10
// function addName(obj, name, value) {
//     obj[name] = value
//     return obj
// }
// console.log(addName({}, "Brutus", 300));
