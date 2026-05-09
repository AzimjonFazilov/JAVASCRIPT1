// console.log(new Date());
// console.log(new Date(86400000));
// console.log(new Date("2010-03-01"));
// console.log(new Date(2024, 2, 1, 13));




//Task1
// function find(date) {
//     if (date.getMonth() == 9 && date.getDate() == 31) {
//         return "Broof"
//     }
//     return "tofee"
// }
// console.log(find(new Date("2013/10/31")));


//Task2
// function find(date) {
//     return Math.ceil(date / 100)
// }
// console.log(find(2002));


//Task3
// function monthName(number) {
//   const months = [
//     "January", "February", "March", "April",
//     "May", "June", "July", "August",
//     "September", "October", "November", "December"
//   ]
//   let date=new Date(2024,number-1,1)
//   let month=date.getMonth()

//   return months[month]
// }
// console.log(monthName(3));   



//task4
// function afterNMonths(year, months) {
//   let cnt=new Date(year,months)
//   return cnt.getFullYear()
// }
// console.log(afterNMonths(1832, 2));


//task5
// function formatDate(date) {
//   let res = ""
//   let mer = new Date(date)
//   let yyyy = mer.getFullYear()
//   let mmm = mer.getMonth() + 1
//   let zzz = mer.getDay()
//   return res + yyyy + mmm + zzz
// }
// console.log(formatDate("11/12/2019"));



//task6
// function hasFriday13(month, year) {
//   return new Date(year, month - 1,13).getDay() === 5
// }
// console.log(hasFriday13(3, 2020));


//task7
// function timeForMilkAndCookies(date) {
//   return date.getMonth() === 11 && date.getDate() === 24
// }
// console.log(timeForMilkAndCookies(new Date(2013, 11, 24))
// );


//task8
// function longestTime(a,b,c){
//     let hour = a * 3600
//     let min = b * 60
//     if(hour >= min && hour >= c){
//         return a
//     }
//    else if(min >= hour && min >= c){
//         return b
//     }
//     else{
//         return c
//     }
// }
// console.log(longestTime(2, 300, 15000));

//task9
// function getDay(date) {
//     let date2=new Date(date)
//     let arr=['1wanbe','2wanbe','3wanbe','4wanbe','juma','wanbe']
//     return arr[date2.getDay()]
// }
// console.log(getDay("12/07/2016"));


//task10
// function days(a,b){
//     let day = new Date(a,b,0)
//     return day.getDate()
// }
// console.log(days(4, 654));


// task 11
// function isValidDate(a,b,c){
//     let date = new Date(c,b-1,a)
//     return date.getFullYear() == c && date.getMonth() == b-1 && date.getDate() == a
// }
// console.log(isValidDate(8, 3, 2020));

//task12
// function convertDate(daet) {
//     let url = new Date(daet)
//     let mm = url.getMonth() + 1
//     let dd = url.getDate()
//     let ll = url.getFullYear()
//     return [mm, dd, ll]
// }
// console.log(convertDate("January 9, 2019")
// );


// task 13
// function palindromicDate(a){
//     let spl1 = a.split("/").join("")
//     let spl = spl1.split("").reverse().join("")
//     return spl1 == spl
// }
// console.log(palindromicDate("02/02/2020"));


// task 14
// function getDays(a,b){
//     let cnt = new Date(a)
//     let cnt1 = new Date(b)
//     return Math.abs((cnt - cnt1) / 86400000)
// }
// console.log(getDays( new Date("June 14, 2019"), new Date("June 20, 2019") ));


//task16
// function daysUntil2021(date) {
//     let a = new Date(date)
//     let zz = new Date(a.getFullYear() + 1, 0, 1)
//     return (zz.getTime() - a.getTime()) / 86400000
// }
// console.log(daysUntil2021("12/28/2020"));
// console.log(daysUntil2021("1/1/2020"));
// console.log(daysUntil2021("2/28/2020"));




//task17
// function threeDaysAgo(arr) {
//     let a = arr.getTime() - (86400000 * 3)
//     let s = new Date(a).getFullYear()
//     let c = new Date(a).getMonth()
//     let d = new Date(a).getDate()
//     return `"${s}-${c}-${d}"`
// }
// console.log(threeDaysAgo(new Date(2018, 0, 1)));


// task 18

// function howUnlucky(a){
//     let cnt = 0
//     for(let i =0 ; i< 12 ; i++){
//         let cnt1 = new Date(a,i,13)
//         if(cnt1.getDay() == 5){
//             cnt ++
//         }
//     }
//     return cnt
// }
// console.log(howUnlucky(2020));


// task 19

// function averageDate(a){
//     let sum = 0
//     for (let i of a) {
//         sum += i.getTime()
//     }
//     let avr = sum / a.length
//     return new Date(avr)
// }
// console.log(averageDate([ new Date(Date.UTC(1970, 0, 1)) ]));


// task 21

// function formatDate(date){
//     return ${date.getFullYear()}, ${date.getMonth()+1} , ${date.getDate()} , ${date.getHours()} , ${date.getMinutes()} , ${date.getSeconds()}
// }
// console.log(formatDate(new Date(2019, 11, 31, 23, 59, 59)));


//task24
// function weekAfter(date) {
//     let b = new Date(date)
//     let zz = b.getTime() + (8640000 * 7)
//     return new Date(zz)
// }
// console.log(weekAfter("12/03/2020")
// );
