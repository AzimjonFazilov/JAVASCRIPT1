
//task1
// function mask(card) {
//     return "*".repeat(card.length - 4) + card.slice(-4);
// }
// console.log(mask("999999292929"));



// task6
// function areaOfCountry(name, area) {
//   return name + " is " + (area / 148940000 * 100) + "% of the total world's landmass";
// }
// console.log(areaOfCountry("Russia", 17098242) );

//task4
// function generation(x, y) {
//     if (x === 0) {
//         return "me!";
//     }
//     if (x > 0) {
//         if (x === 1) {
//             return y === "m" ? "son" : "daughter";
//         }
//         if (x === 2) {
//             return y === "m" ? "grandson" : "granddaughter";
//         }
//         if (x === 3) {
//             return y === "m" ? "great grandson	" : "great granddaughter";
//         }
//     }
//     else {
//         x = Math.abs(x)
//         if (x === 1) {
//             return y === "m" ? "father" : "mother";
//         }
//         if (x === 2) {
//             return y === "m" ? "grandfather" : "grandmother";
//         }
//        if (x === 3) {
//             return y === "m" ? " great grandfather	" : "great grandmother";
//         }
//     }
// }
// console.log(generation(-3, "f"));


//taskk5
// function removeLeadingTrailing(numStr) {
//   return String(Number(numStr));
// }
// console.log(removeLeadingTrailing("03.1400") );




// task6
// function dood(a, b) {
//     let c = b / 148940000 * 100
//     return a + "is " + c + " of the total world's landmass"
// }
// console.log(dood("Russia", 17098242));


//task7
// function findNemo(sentence) {
//     let words = sentence.split(" ");
//     let i = words.indexOf("Nemo");
//     if (index !== -1) {
//         return "I found Nemo at " + (i + 1) + "!";
//     } else {
//         return "I can't find Nemo :(";
//     }
// }
// console.log(findNemo("I am finding Nemo !"));


//task8
// function capToFront(txt) {
//     let upper = "";
//     let lower = "";

//     for (let i = 0; i < txt.length; i++) {
//         if (txt[i] === txt[i].toUpperCase()) {
//             upper += txt[i];
//         } else {
//             lower += txt[i];
//         }
//     }
//     return upper + lower;
// }

// console.log(capToFront("hApPy"));





//task9
// function reverseAndNot(txt) {
//   let reversed = "";
//   for (let i = txt.length - 1; i >= 0; i--) {
//     reversed += txt[i]; 
//   }
//   return reversed + txt; 
// }
// console.log(reverseAndNot(123));










