//Asynchronous JavaSricpt

//Synchronous -> single thread - blocking (jalan baris per baris harus selesai) kalau ada satu proses bermasaalah dia akan stuck, tidak ada kepastian itu berjalan

// console.log("Proses 1");
// console.log("Proses 2");
// console.log("Proses 3");
// console.log("Proses 4");

//Asynchrouns -> multi thread ->non blocking 
//1. Paralel ( ngak cocock untuk pemogramanan karna  ada race, balap@an)
// console.log("Proses 1"); 
// console.log("Proses 2"); 
// setTimeout( () => { 
//     console.log("Proses 3"); 
// }, 5000);
// console.log("Proses 4");
//2
// setTimeout( () => { 
//     console.log("Proses 1"); 
// }, 1000);
// setTimeout( () => { 
//     console.log("Proses 2"); 
// }, 2000);
// setTimeout( () => { 
//     console.log("Proses 3"); 
// }, 5000);
// setTimeout( () => { 
//     console.log("Proses 4"); 
// }, 4000);
//2.Concurrent
// setTimeout( () => { 
//     console.log("Proses 1"); 
//      setTimeout( () => { 
//          console.log("Proses 2"); 
//            setTimeout( () => { 
//     console.log("Proses 3"); 
//            }, 3000);
//      }, 3000);
// }, 1000);


//Promise

let condition = true;
const newPromise = new Promise ((resolve, reject) => {
    if (condition) {
        resolve("Berhasil");
    } else {
      reject("Gagal");
    }
});

//pakai/Consume Promise
//1. then - catch
// newPromise
//   .then( (result) => `${result} !!!`) //proses 1
//   .then( (result2) => console.log(result2)) //proses 2
//   .catch( (error) => console.log(error));


//2. async - await
//Buat dalam function
// (async () => {
//     let result = await newPromise;
//     console.log(result);
// }) ();


//Test get data API from JSONPlaceholder
fetch("") 
  .then((res) => res.json())
  .then((users) => console.log(users));


//mini exercise
//ubah fetch menggunakan async-await
const getUsers = async () => {
    let res = await fetch("")
    let users = await res.json();
    console.log(users);
};