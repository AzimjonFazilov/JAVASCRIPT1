//task1
// class Exam {
//     constructor(arr1, arr2) {
//         this.Task1 = arr1
//         this.Task2 = arr2
//     }
//     isPrime() {
//         let count = 0
//         for (const el of this.Task1) {
//             let cnt = 0
//             for (let i = 0; i <= el; i++) {
//                 if (el % i == 0) {
//                     cnt++
//                 }
//             }
//             if (cnt <= 2) {
//                 count++
//             }
//         }
//         return count
//     }
// }
// let exam = new Exam([2, 3, 4, 5, 9, 11]
// )
// console.log(exam.isPrime());



// Encapsulation => prinsiper hastay ki moda metona yagon zancheniyai class skriti to az class berun faroyod karda nashavad

// class Bankaap {
//     #Balance
//     #RealPassword
//     constructor(password, money) {
//         this.#Balance = 4000
//         this.code = password
//         this.#RealPassword = 2211
//         this.getMoney = money
//     }


//     tekeMoney() {
//         if (this.code != this.#RealPassword) {
//             return "Incorect password"
//         }
//         if (this.#Balance < this.getMoney) {
//             return "Your balance is namerasad"
//         }
//         return `${this.getMoney}: Baqiya ${this.#Balance - this.getMoney}`
//     }
// }
// let check = new Bankaap(2211, 1000)
// console.log(check.tekeMoney());
// console.log(check.RealPassword);





//PDF
// class Task1 {
//     constructor(...arr) {
//         this.arr = arr
//     }
//     second() {
//         return this.arr.flat()
//     }
// }
// let find = new Task1([1, 2, 3], [4, 5], [6, 7])
// console.log(find.second())



// class Task2 {
//     constructor(arr) {
//         this.filter = arr.toSorted((a, b) => b - a)
//     }
//     second() {
//         return this.filter[1]
//     }
// }
// let find = new Task2([10, 40, 30, 20, 50])
// console.log(find.second());



// class Task3 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let result = []
//         for (let i = 0; i < this.arr.length; i++) {
//             if (this.arr[i]) {
//                 result.push(this.arr[i])
//             }
//         }
//         return result
//     }
// }
// let find = new Task3([0, 1, false, 2, "", 3])
// console.log(find.second());


// class Task4 {
//     constructor(num1, num2) {
//         this.arr = num1
//         this.arr1 = num2
//     }
//     second() {
//         let res = []
//         for (let i = 1; i <= this.arr1; i++) {
//             res.push(this.arr * i)
//         }
//         return res
//     }
// }
// let find = new Task4(7, 5)
// console.log(find.second());





// class Task5 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let res = 0
//         for (let i = 0; i < this.arr.length; i++) {
//             res += this.arr[i]
//         }
//         return res > 25
//     }
// }
// let find = new Task5([1, 2, 3, 20])
// console.log(find.second()); 



// class Task6 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let cnt = this.arr.slice()
//         for (let i = this.arr.length - 2; i >= 0; i--) {
//             cnt.push(this.arr[i])
//         }
//         return cnt
//     }
// }
// let find = new Task6([0, 2, 4, 6])
// console.log(find.second());


// class Task7 {
//     constructor(arr) {
//         this.arr = arr
//     }

//     second() {
//         let cnt = 0

//         for (let i = 0; i < this.arr.length; i++) {
//             cnt += this.arr[i] * i
//         }

//         return cnt
//     }
// }
// let find=new Task7([1, 2, 3, 4, 5])
// console.log(find.second());


// class Task8 {
//     constructor(str) {
//         this.str = str
//     }
//     second() {
//         let words = this.str.split(" ")  
//         let i = words.indexOf("Nemo")
//         if (i !== -1) {
//             return "I found Nemo at " + (i + 1) + "!"
//         } else {
//             return "I can't find Nemo :("
//         }
//     }
// }
// let find=new Task8("I am finding Nemo !")
// console.log(find.second());


// class Task9 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let sum = 0
//         for (let i = 0; i < this.arr.length; i++) {
//             let box = this.arr[i]
//             sum += box[0] * box[1] * box[2]
//         }
//         return sum
//     }
// }
// let find = new Task9([[4, 2, 4], [3, 3, 3], [1, 1, 2], [2, 1, 1]])
// console.log(find.second()) 


// class Task10 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let cnt = 0
//         for (let i = 0; i < this.arr.length; i++) {
//             if (typeof this.arr[i] === "number") {
//                 cnt += this.arr[i]
//             }
//         }
//         return cnt
//     }
// }
// let find=new Task10([1, 2, "13", "4", "645"])
// console.log(find.second());


// class TAsk11 {
//     constructor(arr) {
//         this.arr = arr
//     }

//     second() {
//         return this.arr.map(e => e + "7")
//     }
// }
// let find =new TAsk11(["G", "F", "C"])
// console.log(find.second());

//task12


// class task13 {
//     constructor(arr) {
//         this.arr = arr
//     }

//     second(str) {
//         if (str === "Asc") {
//             return this.arr.sort((a, b) => a - b)
//         }
//         if (str === "Des") {
//             return this.arr.sort((a, b) => b - a)
//         }
//         return this.arr
//     }
// }
// let find=new task13([7, 8, 11, 66], "Des")
// console.log(find.second());



// class task15 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let empty = []
//         for (const e of this.arr) {
//             if (empty.includes(e) == false) {
//                 empty.push(e)
//             }
//         }
//         return empty
//     }
// }
// let find=new task15([1, 0, 1, 0])
// console.log(find.second());


// class task16 {
//     constructor(...arr) {
//         this.arr = arr
//     }
//     second() {
//         for (const e of this.arr) {
//             if (!e) {
//                 return "false"
//             }
//         }
//         return "true"
//     }
// }
// let find=new task16(true, true, false)

// console.log(find.second());


// class task17 {
//     constructor(arr) {
//         this.arr = arr
//     }

//     second(str) {
//         return this.arr.sort((a, b) => b - a)
//     }
// }
// let find = new task17([7, 8, 11, 66])
// console.log(find.second());


// class task18 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let empty = []
//         for (const e of this.arr) {
//             if (empty.includes(e) == false) {
//                 empty.push(e)
//             }
//         }
//         return empty.sort((a,b)=>a-b)
//     }
// }
// let find=new task18([1, 4, 4, 4, 4, 4, 3, 2, 1, 2])
// console.log(find.second());


// class task19 {
//     constructor(arr) {
//         this.arr = arr
//     }

//     second() {
//         return this.arr.indexOf(NaN)
//     }
// }
// let find = new task19([1, 2, NaN])
// console.log(find.second());


// class task20 {
//     constructor(str) {
//         this.str = str
//     }

//     second() {
//         return this.str.replaceAll("a", 4).replaceAll("e", 3).replaceAll("i", 1).replaceAll("o", 0).replaceAll("s", 5)
//     }
// }
// let find=new task20("javascript is cool")
// console.log(find.second());


// class task21 {
//     constructor(arr) {
//         this.arr = arr
//     }

//     second() {
//         return this.arr.map(e => e.charAt(0).toUpperCase()+ e.slice(1).toLowerCase())
//     }
// }
// let find=new task21(["mavis", "senaida", "letty"])
// console.log(find.second());



// class TAsk22 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let posit = this.arr.filter(e => e > 0)
//         posit.sort((a, b) => a - b)
//         return posit[0] + posit[1]
//     }
// }
// let find = new TAsk22([19, 5, 42, 2, 77])
// console.log(find.second());


// class TAsk23 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {

//         return this.arr.filter(e => Array.isArray(e)).length
//     }
// } 
// let find = new TAsk23([[1, 2, 3], [1, 2, 3], [1, 2, 3]])
// console.log(find.second());

// class Task24 {
//     constructor(women, men) {
//         this.women = women
//         this.men = men
//     }

//     second() {
//         if (this.women.length !== this.men.length) {
//             return "sizes don't match"
//         }
//         let pairs = []
//         for (let i = 0; i < this.women.length; i++) {
//             pairs.push([this.women[i], this.men[i]])
//         }
//         return pairs
//     }
// }
// let find = new Task24(["Elise", "Mary"], ["John", "Rick"])
// console.log(find.second());


// class task25 {
//     constructor(arr, n) {
//         this.arr = arr
//         this.n = n
//     }
//     second() {
//         for (let i = 0; i < this.n; i++) {
//             this.arr = this.arr.map(num => {
//                 if (num % 2 === 0) {
//                     return num - 2
//                 } else {
//                     return num + 2
//                 }
//             })
//         }
//         return this.arr
//     }
// }
// let find=new task25([3, 4, 9], 3)
// console.log(find.second());


// Task26
// class task26{
//     constructor(arr,num) {
//         this.filterd = arr
//         this.numm=num
//     }

//     find(){
//         for(let i=0 ; i<this.numm ; i++){
//           this.filterd =  this.filterd.map((a)=>a%2==0 ? a-2 : a+2)
//         }
//         return this.filterd
//     }

// }
// let find1 = new task26([3, 4, 9], 3)
// console.log(find1.find());


// Task27
// class task27{
//     constructor(arr) {
//         this.filterd=arr
//     }

//     transformUpvotes(){
//         return this.filterd.replaceAll("k","00")
//     }
// }
// let find = new task27("6.8k 13.5k")
// console.log(find.transformUpvotes());



// class task28 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         return this.arr.filter(e => e > 0)
//     }
// }
// let find = new task28([-5, 1, -7, -5, -2, 3, 3, -5, -1, -1])
// console.log(find.second());


// class task29 {
//     constructor(arr, target) {
//         this.arr = arr
//         this.target = target
//     }
//     second() {
//         let sum = 0
//         this.arr.forEach((e, i) => {
//             if (e === this.target) {
//                 sum += i
//             }
//         })
//         return sum
//     }
// }
// let find=new task29([0, 3, 3, 0, 0, 3], 3)
// console.log(find.second());


// class Task30 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let cnt = 0
//         let res = 0
//         for (let num of this.arr) {
//             if (num > 0) {
//                 cnt++
//             } else if (num < 0) {
//                 res += num
//             }
//         }

//         return [cnt, res]
//     }
// }
// let find=new Task30([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -11, -12, -13, -14, -15]) 
// console.log(find.second());


// Task31
// class task31{
//     constructor(arr) {
//         this.filterd=arr
//     }

//     countPosSumNeg(){
//         let posisum =0 
//         let negasum =0
//         for(let i=0 ; i<this.filterd.length ; i++){
//             if(this.filterd[i] >0){
//                 posisum ++
//             }
//             if(this.filterd[i] < 0){
//                 negasum += this.filterd[i]
//             }
//         }
//         return [posisum,negasum]
//     }
// }
// let find = new task31([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -11, -12, -13, -14, -15])
// console.log(find.countPosSumNeg());


// Task32
// class task32{
//     constructor(arr) {
//         this.filterd=arr
//     }

//     flickSwitch(){
//         let cnt = []
//         let res = true
//         for(let i=0 ; i<this.filterd.length ;i ++){
//             if(this.filterd[i] == "flick"){
//                 res = !res
//             }
//             cnt.push(res)
//         }

//         return cnt 
//     }
// }
// let find = new task32(["edabit", "flick", "eda", "bit"])
// console.log(find.flickSwitch())

// class Task33 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let cnt = 0
//         let res = 0
//         for (let num of this.arr) {
//             if (num % 2 == 0) {
//                 cnt += num
//             } else {
//                 res += num
//             }
//             if (cnt>res) {
//                 return "Even and Odd are the same"
//             }
//             else{
//                 "Even is greater than Odd"
//             }
//         }

//         return [cnt , res]
//     }
// }
// let find = new Task33([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -11, -12, -13, -14, -15])
// console.log(find.second());


// class Task34 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let cnt = 0
//         let res = 0
//         for (let num of this.arr) {
//             if (num % 2 == 0) {
//                 cnt += num
//             } else {
//                 res += num
//             }
//             if (cnt>res) {
//                 return "Even and Odd are the same"
//             }
//             else{
//                 "Even is greater than Odd"
//             }
//         }
//         return [cnt , res]
//     }
// }
// let find = new Task34([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, -11, -12, -13, -14, -15])
// console.log(find.second());


// class Task35 {
//     constructor(arr) {
//         this.arr = arr
//     }
//     second() {
//         let cnt = []
//         for (let i = 1; i < this.arr.length - 1; i++) {
//             if (this.arr[i] > this.arr[i - 1] && this.arr[i] > this.arr[i + 1]) {
//                 cnt.push(this.arr[i])
//             }
//         }
//         return cnt
//     }
// }
// let find=new Task35([4, 5, 2, 1, 4, 9, 7, 2])
// console.log(find.second());


// class task36 {
//     constructor(arr, arr1) {
//         this.arr = arr
//         this.arr1 = arr1
//     }
//     second() {
//         let cnt = 0
//         for (const e of this.arr) {
//             cnt += e
//             if (cnt === this.arr1) {
//                 return "true"
//             }
//         }
//         return "false"
//     }
// }
// let find = new task36([4, 5, 6, 7, 8, 9], 13)
// console.log(find.second());


// class task37 {
//     constructor(arr, num) {
//         this.filterd = arr
//         this.numm = num
//     }

//     checkSum() {
//         for (let i = 0; i < this.filterd.length; i++) {
//             for (let j = i + 1; j < this.filterd.length; j++) {
//                 if (this.filterd[i] + this.filterd[j] == this.numm) {
//                     return true
//                 }
//             }
//         }
//         return false
//     }
// }
// let find = new task37([4, 5, 6, 7, 8, 9], 13)
// console.log(find.checkSum());


// class task38{
//     constructor(arr) {
//         this.filterd=arr
//     }

//     incrementToTop(){
//         let sum = 0
//         let max = Math.max(...this.filterd)
//         for (const i of this.filterd) {
//             sum += max - i
//         }
//         return sum
//     }
// }
// let find = new task38([4, 3, 4])
// console.log(find.incrementToTop());

// class task39 {
//     constructor(arr, num) {
//         this.arr = arr
//         this.num = num
//     }

//     second() {
//         if (this.arr.length === 0) {
//             return "No array has been selected"
//         }

//         this.arr.push(this.num)
//         this.arr.shift()
//         return this.arr
//     }
// }
// let find=new task39([7, 6, 3, 23, 17], 10)
// console.log(find.second());




// class Task64 {
//     constructor(arr) {
//         this.filter = arr.map((e) => e.r eplace("!", ""))
//     }
//     evenFactorial() {
//         let cnt = 0
//         for (const e of this.filter) {
//             let count = 1
//             for (let i = 1; i <= Number(e); i++) {
//                 count *= i
//             }
//             cnt += count
//         }
//         return cnt
//     }
// }
// let find=new Task64(["2!", "3!"])
// console.log(find.evenFactorial());