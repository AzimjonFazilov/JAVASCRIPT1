// let usre = ["Azim", "Fazilov", "14", "Dushanbe", "MTMU-9"]
// let usre1 = ["Azim", "Fazilov", "14", "Dushanbe", "MTMU-9"]
// let usre2 = ["Azim", "Fazilov", "14", "Dushanbe", "MTMU-9"]
// usre2[5] = "2"
// console.log(`Name:${usre[0]} Surname:${usre[1]} Age:${usre[2]} Location:${usre[3]} School:${usre[4]} `);
// console.log(`Name:${usre1[0]} Surname:${usre1[1]} Age:${usre1[2]} Location:${usre1[3]} School:${usre1[4]}`);
// console.log(`Name:${usre2[0]} Surname:${usre2[1]} Age:${usre2[2]} Location:${usre2[3]} School:${usre2[4]}`);


//Change element in Array


//1)push
// let Array=[1,2,true,false,"salom"]
// Array.push("Aleykum","Salom","2")
// console.log(Array);

//2)pop
// let Array=[1,2,true,false,"salom"]
// Array.pop()
// Array.pop()
// Array.pop()
// console.log(Array);



//3)unshift
// let Array=[1,2,3,4]
// Array.unshift("salom")
// console.log(Array);



//4)shift
// let Array=[1,2,3,4,5]
// Array.shift()
// Array.shift()
// Array.shift()
// console.log(Array);



//5)concat
// let Array=[1,2,3,4]
// let Array1=[2,3,5]
// let Array2=Array.concat(Array1)
// console.log(Array2);


//6)slice 
// let Array=[1,2,3,4,5]
// console.log(Array.slice(1,3));



//7)join=>Hamai elemantoi hamu array megirad yakjoya mekunad
// let Array=([1,2,3,4],[1,2,34,4])
// console.log(Array.join(""));




//8)splice
// let array=[1,2,3,4,5]
// array.splice(1,3,"salom",true)
// console.log(array);


//9)reverse
// let array = [1, 2, 3]
// console.log(array == array.reverse());



//10)toReverse
// let array=[1,2,3]
// console.log(array==array.toReversed());




//task1
// function gcd(arr) {
//     let cnt = 0
//     for (let i = 0; i < arr.length; i++) {
//         cnt += arr[i]
//     }
//     return cnt
// }
// console.log(gcd([2, 4, 6, 8]));



//task2
// function maxNum(num) {
//     let max = -99999
//     for (let i = 0; i < num.length; i++) {
//         if (num[i] > max) {
//             max = num[i]
//         }
        
//     }
//     return max
// }
// console.log(maxNum([1, 2, 3, 4]));


//task3
// function evenCount(array) {
//     let cnt = 0
//     for (let i = 0; i < array.length; i++) {
//         if (array[i] % 2 == 0) {
//             cnt++
//         }
//     }
//     return cnt
// }
// console.log(evenCount([1, 2, 3, 4, 5, 6]));



//task4
// function gcd(a,b) {
//     if (b.includes(a)) {
//         return true
//     }
//     return false
// }
// console.log(gcd([10, 20, 30, 40, 50], 30));
