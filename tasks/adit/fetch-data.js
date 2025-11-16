export const fetchData = (status) => {
  return new Promise((resolve, reject) => {
    if (status) {
      resolve("Data berhasil disimpan");
    } else {
      reject("Gagal mengambil data");
    }
  }, 3000);
};

//then catch
//  then() menangani hasil sukses dari promise
// catch() menangani error jika promise gagal
// fetchData(true)
//   .then((oke) => {
//     console.log("then-catch:", oke);
//   })
//   .catch((error) => {
//     console.log("then-catch:", error.message);
//   });

//async await
// async await membuat penulisan Promise lebih rapi seperti kode sinkron
// try menangkap sukses (resolve)
// catch menangkap error (reject)
// const getData = async () => {
//   try {
//     const hasil = await fetchData(falses);
//     console.log("async-await:", hasil);
//   } catch (error) {
//     console.log("async-await:", error);
//   }
// };

// getData();
