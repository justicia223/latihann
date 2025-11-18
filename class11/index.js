//Destructuring & Module
//1.Destructuring Array & Object

//Structuring Array/membuat array
let numbers = [1, 2, 3, 4, 5];

//Destructuring Array
// let num1 = numbers[0];
// let num2 = numbers[1];
// let num3 = numbers[2];
// let num4 = numbers[3];
// let num5 = numbers[4];

// const [num1, num2, num3, num4, num5] = numbers;
// console.log(num1, num2, num3, num4, num5);

//Destructuring sebagian item dalam array
//dilihat dari posisi indexnya
// const [, num2, num3, ,] = numbers;
// console.log(num2, num3);

//Destructuring dengan rest parameter
// const [num1, ...rest] = numbers;
// console.log(num1, rest);

// //Destructuring Object
// const student1 = {
//     fullName: "John",
//     age: 25,
//     status: "active",
// };

// const fullName = student1.fullName;
//cost age = student1.age;
//const status = student1.status;

// const {fullName, age, status } = student1;
// console.log(fullName, age, status);

// //destructuring sebagian object
// cost {age } = student1;
// console.log(age);

//destructuring object dengan rest
//Tipe data rest parameter pada object adalah 
const { fullName, ...rest } = student1;
console.log(fullName);
console.log(rest);


//lihat mini exercise
//lihat exercise 4 modifikasi



//2.Module
import {student as mahasiswa, numbers as angka} from "./data.js";
import sayGreetings from "./sayGreetings.js";

console.log(mahasiswa); //student sudah tidak dikenali
console.log(angka);

ucapkanSalam();


