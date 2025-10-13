// IFFE Callback Function
// 1.IFFE (Immmediately Invoked Fuction Expression )
//  self-executing anonymous function
(function () {
    console.log("Hello World");
})();
//IIFE with parameter & return value
let output = (function (fullName) {
    console.log("Hello " + fullName);
})("John");

console.log(output);

