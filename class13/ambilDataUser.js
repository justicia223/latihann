

// export function ambilDataUser() {
//     fetch("https://reqres.in/api/users")
//     then((response) => {
//         return response.json();
//     })
//     .then((data) => {
//         console.log("=== Data Users (Promise Chaining) ===");
//         data.data.forEach((user) =>  
//         {
//             console.log("First Name: ${user.first_name}, Last Name: ${user.last_name}");
//         });
//     })
//     .catch((error) => {
//         console.error("Error fetching data:", error);
//     });
// }

//pertanyaan:
//1. Mengapa kita butuh  ,json() setelah fetch()?
// jawab: -fetch() return response object, bukan data JSON langsung
//        -.json() mengubah response body menjadi JavaScript object
//2.Jika API gagal merespons, bagaimana cara menambahkan error handling?
//jawab: -gunakan .catch() diakhir Promise chain.




export async function ambilDataUser() {
    try {
        const response = await fetch("https://reqres.in/api/users");
        const data =await response.json();

        data.data.forEach((user) => {
            console.log('Nama Lengkap: $(user.first_name} ${user.last_name}');
    });      
    } catch(error) {
        console.error("Terjadi error:", error);
    }
    
}

//Pertanyaan:
//Apa perbedaan pendekatan Promise chaining dengan async/await
//jawab: Promise Chaining menggunakan .then() dan .catch() agar asynchronous berurutan, async/await: menggunakan await dan try...catch, lebih mudah dibaca 