
async function message() {
    const msg = await helloWorld();
    console.log(msg);
}

import { helloWorld } from "./helloWorld";

//pertanyaan
// 1.karna await digunakan untuk menunggu promise selesai resolve sebelum lanjut ke kode berikutnya
// 2.kita tidak akan mendapatkan nilai string yang diharapkan
// 3. agar function bisa diakses dari file lain (export)
//    import untuk menggunakan function yang sudah diexport