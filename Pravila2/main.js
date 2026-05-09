//task1\\ => Фунсияхое хастан ки дар параметри ягон функсияи дигар меояд collback меноманд
// function sum(a, b) {
//     return a + b
// }
// function sum1(find) {
//     return find(10, 20) * 2
// }
// console.log(sum1(sum));





//task2\\foreach => Мисли фор (Loop)
// function sum(arr) {
//     let cnt=0
//     arr.forEach((e) => {
//         cnt+=e
//     });
//     return cnt
// }
// console.log(sum([1,1,2]));






//task3\\ Collback(map) => Misli foreach (Farqiatash map return karda metavonad => Masiva return mekunad)
// function sum(arr) {
//     let cnt = 0
//     return arr.map((e,i) => typeof e)
// }
// console.log(sum([1,2,3,4,5]));






//task4\\ Filter=> massiv return mekna zavisitay sharti(if) mo
// function sum(arr) {
//     return arr.filter((e, i) => e % 2 == 0)
// }
// console.log(sum([1,2,3,4,5,6,7]));






//task5\\ Find => massiva mekova va hamu elementeki ay sharti mo durust megalta yakum yoftagisha return mekna
// function some(arr) {
//     return arr.find((e)=>{
//         if (e.length<5) {
//             return e
//         }
//     })
// }
// console.log(some(["Azim","Anas","Sabrina"]));






//task6\\ toSorted => metodi callbackdoray => baroi sartirofka kardani massiv darkoray (agar ragam boshad xurd ba kalon az kalon ba mayda alfabit bosha cho ba cho mekna)
// function some(arr) {
//     return arr.toSorted()
// }
// console.log(some(["Azim","Zim"]));




//task7\\ Reduce => Yak metodi callbackdori array buda baroi summa array (summay zarb) yoftan lozim meshava
// function sum(arr) {
//     return arr.reduce((acum,curent)=>acum+curent,0)
// }
// console.log(sum([1,2,3,4,5]));





//Object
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




//1) For in => rangi for of value neu key megira
// function find(arr) {
//     let cnt = 0
//     for (let key in arr) {
//         cnt += arr[key]
//     }
//     return cnt
// }
// console.log(find({ price1: 1200, prise2: 4300,watch:20 }));




// function find(arr) {
//     for (let key in arr) {
//         console.log(arr[key]);
//     }
// }
// console.log(find({ price1: 1200, prise2: 4300, watch: 20 }))


//2)Object keys() => klujoe yak object tipa array mekna metia
// function find(arr) {
//     let cnt = 0
//     let arr = Object.keys(arr)
//     arr.forEach((e) => {
//         cnt += arr[e]
//     });
//     return cnt
// }
// console.log(find({ price1: 1200, prise2: 4300, watch: 20 }))


//3)Object value() => value yak object tipa array mekna metia
// function find(obj) {
//     let arr = Object.values(obj)
//     return arr.reduce((a, b) => a * b, 1)
// }
// console.log(find({ price1: 1200, prise2: 4300, watch: 20 }))


//4)Object.entries() => E megira massive massevo mekna
// function find(obj) {
//     let arr = Object.entries(obj)
//     return arr
// }
// console.log(find({ price1: 1200, prise2: 4300, watch: 20 }))


//Object.fromEntries() => E megira massiv mekna obratno


