// IFFE Callback Function
// 1.IFFE (Immmediately Invoked Fuction Expression )
//  self-executing anonymous function
//(function () {
  //  console.log("Hello World");
//})();
//IIFE with parameter & return value
//let output = (function (fullName) {
   // console.log("Hello " + fullName);
//})("John");

//console.log(output);

//2. CallBack Function
//function passed intooo another functiono as an argument

// function greetings(callback) {
//   callback();
// }
// greetings(function () {
//     console.log("Hello Callback")
// });

//callback with parameter and return value
// function greetings(callback) {
//    let result = callback("John");
//    console.log(result);
// }
// //callback function must be an anonymous function
// let output = greetings(function (full_Name) {
//     return "Hello" + fullName 
// });
// console.log(output);

//exervise #01
//buat program untuk menghitung BMI dimana menggunakan
//1.IIFE
//2.Callback Function
//yang memiliki parameter dan return value