// let Azim = {
//     Fullname: "Azim Fazilov",
//     Age: "15",
//     School: "9",
//     National:"Dushanbe",
// }
// console.log(Azim);




// let Azim = {
//     Fullname: "Azim Fazilov",
//     Age: "15",
//     School: "9",
//     National: "Dushanbe",
// }
// Azim.Fullname = "Fazilov Azim"
// console.log(Azim);





// let Azim = {
//     Fullname: "Azim Fazilov",
//     Age: "15",
//     School: "9",
//     National: "Dushanbe",
// }
// console.log(Azim.Fullname, Azim.Age);
// console.log(Azim["Fullname"]);





//task1
// function valueObj(arr) {
//     let cnt=[]
//     for (let key in arr) {
//         cnt.push(arr[key])
//     }
//     return cnt
// }
// console.log(valueObj({a: 1, b: 2}))


//task2
// function isEqualObj(obj, obj1) {
//     let objkey = Object.values(obj)
//     let objkey1 = Object.values(obj1)
//     let objkey3 = Object.keys(obj)
//     let objkey4 = Object.keys(obj1)
//     for (let i = 0; i < objkey3.length; i++) {
//         if (objkey3[i] != objkey4[i]) {
//             return false
//         }
//     }
//     for (let i = 0; i < objkey.length; i++) {
//         if (objkey[i] != objkey1[i]) {
//             return false
//         }
//     }
//     return true
// }
// console.log(isEqualObj({a:1, b:2}, {a:1, b:"2"}));


//task3
// function stringObjLN(str) {
//     let filter = str.replaceAll(" ", "")
//     let filter1 = filter.replaceAll(",", "")
//     let number = 0
//     let latters = 0
//     for (const i of filter1) {
//         if (i >= 0) {
//             number++
//         }
//         else {
//             latters++
//         }
//     }
//     return { letters: latters, numbers: number }
// }
// console.log(stringObjLN("Hello, World"));


//task4
// function objKV(obj) {
//     let res = {}
//     for (let k in obj)
//      res[obj[k]] = k
//     return res
// }
// console.log(objKV({ a: 1, b: 2 }))


// //task5
// function seniorUserj(arr) {
//     let sort = arr.toSorted((a, b) => b.age - a.age)
//     return sort[0]
// }
// console.log(seniorUserj([{
//     name: "John"
//     , age: 22
// },
// {
//     name: "Johnson"
//     , age: 39
// }]));


// function seniorUserj(arr) {
//     let min = arr[0]
//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i].age > min.age) {
//             min = arr[i]
//         }
//     }
//     return min
// }
// console.log(seniorUserj([{
//     name: "John"
//     , age: 22
// },
// {
//     name: "Johnson"
//     , age: 39
// }])
// );



//task6
// function objUn(arr) {
//     let arrOfvalues=Object.values(arr)
//     if (arrOfvalues.includes(undefined)) {
//         return true
//     }
//     else{
//         return false
//     }
// }
// console.log(objUn({name: undefined, age: 11})
// );



// function objUn(obj) {
//     for (let key in obj) {
//         if (obj[key] === undefined) {
//             return true
//         }
//     }
//     return false
// }
// console.log(objUn({ name: false, age: 14 }));


//task7
// function objUn(arr) {
//     for (const key in arr) {
//         if (arr[key] === undefined) {
//             return true
//         }
//     }
//     return false
// }
// console.log(objUn({name: false, age:14}));



//task8
// function objArr(obj) {
//     for (const key in obj) {
//         if (Array.isArray(obj[key])) {
//             return true
//         }
//     }
//     return false
// }
// console.log(objArr({
//     name: "John"
//     , age: [1, 2, 3]
// })
// );


// function objArr(arr) {
//     for (const key in arr) {
//         if (typeof arr[key] == "object") {
//             return true
//         }
//     }
//     return false
// }
// console.log(objArr({name: "John", age: [1, 2, 3]}));


//task9
// function objUser(obj) {
//     return { name: obj.name, year: obj.year, age: 2023 - obj.year, start: obj.year + 7, end: obj.year + 18 }
// }
// console.log(objUser({name: "John"
// , year: 1992}));



//task10
// function objSumNum(obj) {
//   let sum = 0
//   for (let key in obj) {
//     if (typeof obj[key] === "number") {
//       sum += obj[key]
//     }
//   }
//   return sum
// }
// console.log(objSumNum({a: "dsadsa"
// , b: 123, c: 345}));


//task11
// function objLength(arr) {
//     let cnt = 0
//     for (let key in arr) {
//         cnt ++
//     }
//     return cnt
// }
// console.log(objLength({a: "dsadsa"
// , b: 123, c: 345}));


//task12
// function objLength(arr) {
//     let cnt = 0
//     for (let key in arr) {
//         cnt ++
//     }
//     return cnt
// }
// console.log(objLength({a: "dsadsa"
// , b: 123, c: 345}));



//task13
// function objConcateString(obj) {
//     let result = ""
//     for (let key in obj) {
//         if (typeof obj[key] === "string") {
//             result += obj[key]
//         }
//     }
//     return result
// }
// console.log(objConcateString({ a: "dsadsa", b: 123, c: "abc" }));


//task14
// function changeObj(obj1, obj2) {
//     let ent1 = Object.entries(obj1)
//     let ent2 = Object.entries(obj2)
//     let newObj1 = {}
//     let newObj2 = {}
//     for (let i = 0; i < ent1.length; i++) {
//         newObj1[ent2[i][0]] = ent1[i][0]
//         newObj2[ent2[i][0]] = ent1[i][0]
//     }
//     return [newObj1,newObj2]
// }
// console.log(changeObj({a: 1, b: 2,}, {c: 3, d:4}));


//task15
// function objStrNum(obj) {
//     let ent1 = Object.entries(obj)
//     let filteredArr = ent1.filter((e) => {
//         let cnt = 0
//         let cntstr = 0
//         for (let i = 0; i < e[1].length; i++) {
//             if (e[1][i] >= 0) {
//                 cnt++
//             }
//             else {
//                 cntstr++
//             }
//         }
//         if (cnt > 0 && cntstr > 0) {
//             return e
//         }
//     })
//     return Object.fromEntries(filteredArr)
// }
// console.log(objStrNum({
//     a: "dsadsa"
//     , b: "abc11", c: "abc"
// }));
