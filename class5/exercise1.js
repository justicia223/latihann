// Nama:seran justicia

//1. IIFE
// let bmiIIFE = (function (weight, height) {
//     let bmi = weight / (height * height);
//     return bmi;
// })(55, 1.55);

// console.log("BMI dari IIFE:", bmiIIFE);

//2. Callback Function
function bmi(weight, height, callback) {
    return callback(weight, height);
}

function hitungBMI(weight, height) {
    return weight / (height * height);
}

let bmiHasil = bmi(55, 1.55, hitungBMI);
console.log("BMI (Callback);", bmiHasil);