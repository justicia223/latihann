//Javascript Conditional & loop
//1.JavaScript conditional
//a.if-else
let suhu = 38
if (suhu >= 37){
    console.log("Suhu Panas");
} else {
    console.log("Suhu Normal");
}

//b. if - else if - else
//Jika Nilai 91 - 100 nilai A
//JIka nilai 81 - 90 nilai B
//Jika Niai 71 - 80 nilai C
//Jika nilai <= 70 nilai D
let nilai = 85;
if (nilai >= 91 && nilai <= 100){
    console("Nilai A");
} else if (nilai >= 81 && nilai <= 90) {
    console.log("Nilai B");
} else if (nilai >= 71 && nilai <= 80) {
    console.log("Nilai C");
} else if (nilai <= 70){
    console.log("NIlai D");
} else {
    console.log("Out of range");
}

//3. swithch - case

let hari = 1;
switch(hari) {
    case 1:  //if (hari ===1)
       console.log("Minggu");
       break;
    case 2:  //if (hari ===1)
       console.log("Senin");
       break;
    case 3:  //if (hari ===1)
       console.log("Selasa");
       break;
    case 4:  //if (hari ===1)
       console.log("Rabu");
       break;
    case 5:  //if (hari ===1)
       console.log("Kamis");
       break;
    case 6:  //if (hari ===1)
       console.log("Jumat");
       break;
    case 7:  //if (hari ===1)
       console.log("Sabtu");
       break;
    default:
        console.log("Out of Range");
}

//2.JavaScript Loop
//a. for-loop
// for (let i=0; i<=10; i++){
//     console.log(i);
// }

// //b. while-loop (bayar dulu baru mkng)
// let i = 1;
// while (i <= 10) {
//     console.log(i);
//     i++;
// }

// //c. do-while loop (mkng dulu baru bayar)
// let i = 1
// do {
//     console.log(i);
//     i++;
// }while (i <= 10);

//Array built-in method
let numbers = [1, 2, 3, 4, 5];

console.log(numbers);

for(let i = 0; i<5; i++) {
    console.log(numbers[i]);
}

// //1. forEach()
// numbers.forEach(function(value) {
//     console.log(value);
// });

// //2. map()
//  output = numbers.map(function(value) {
//     return value + 2;
// });
// console.log(output)

// //3.filter()
//  output = numbers.filter(function(value) {
//     return value > 2;
// });
// console.log(output);

//4.find()
 output = numbers.find(function(value) {
    return value > 2;
});
console.log(output);