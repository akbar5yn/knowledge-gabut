const daftarBuku = [
    { judul: "Laskar Pelangi", penulis: "Andrea Hirata", tahunTerbit: 2005, harga: 100000, diskon: 10 },
    { judul: "Bumi Manusia", penulis: "Pramoedya Ananta Toer", tahunTerbit: 1980, harga: 100000, diskon: 20 },
    { judul: "Negeri 5 Menara", penulis: "Ahmad Fuadi", tahunTerbit: 2009, harga: 100000, diskon: 30 },
    { judul: "Pulang", penulis: "Tere Liye", tahunTerbit: 2015, harga: 100000, diskon: 55 },
];
const filterBook = [];
const index = () => {
    const hitungDiskon = (books) => {
        var _a, _b, _c, _d;
        let hargaAkhir = 0;
        for (let i = 0; i < books.length; i++) {
            if ((_a = books[i]) === null || _a === void 0 ? void 0 : _a.diskon) {
                const totalDiskon = ((_b = books[i]) === null || _b === void 0 ? void 0 : _b.harga) * (((_c = books[i]) === null || _c === void 0 ? void 0 : _c.diskon) / 100);
                hargaAkhir = ((_d = books[i]) === null || _d === void 0 ? void 0 : _d.harga) - totalDiskon;
            }
        }
        return {
            hargaAkhir
        };
    };
    // // Panggil fungsi secara langsung di sini
    console.log("diskon 20", hitungDiskon(daftarBuku));
    // const findBook = (bookList: IBooks[]) => {
    //     for (let i = 0; i < bookList.length; i++) {
    //         // Using non-null assertion since we're iterating within bounds
    //         if (bookList[i]!.tahunTerbit < 2010) {
    //             filterBook.push(bookList[i]!)
    //         }
    //     }
    //     return {
    //         filterBook
    //     }
    // }
    // console.log(JSON.stringify(findBook(daftarBuku), null, 1));
    // const hitungNilaiUjian = (nilaiUjian: number[]) => {
    //     // Handle empty array case
    //     if (nilaiUjian.length === 0) {
    //         return {
    //             totalNilai: 0,
    //             nilaiTerendah: undefined,
    //             nilaiTertinggi: undefined
    //         }
    //     }
    //     let totalNilai = 0
    //     let nilaiTertinggi = nilaiUjian[0]!
    //     let nilaiTerendah = nilaiUjian[0]!
    //     for (let i = 0; i < nilaiUjian.length; i++) {
    //         totalNilai += nilaiUjian[i]!
    //         if (nilaiUjian[i]! > nilaiTertinggi) {
    //             nilaiTertinggi = nilaiUjian[i]!
    //         }
    //         if (nilaiUjian[i]! < nilaiTerendah) {
    //             nilaiTerendah = nilaiUjian[i]!
    //         }
    //     }
    //     return {
    //         totalNilai,
    //         nilaiTerendah,
    //         nilaiTertinggi
    //     }
    // }
    // console.log("total nilai:", hitungNilaiUjian([75, 10, 20, 30]));
    // const fetchData = () => {
    //     return new Promise<IBooks[]>((resolve, reject) => {
    //         setTimeout(() => {
    //             const success = true
    //             if (success) {
    //                 const data = daftarBuku
    //                 resolve(data)
    //             } else {
    //                 reject("Data gagal di fetching")
    //             }
    //         }, 2000)
    //     })
    // }
    // const prosesDataBuku = async () => {
    //     try {
    //         const dataBuku = await fetchData()
    //         bookList = dataBuku
    //         console.log("Data berhasil diterima:", JSON.stringify(bookList, null, 1));
    //     } catch (e) {
    //         console.error("Terjadi kesalahan:", e);
    //     }
    // }
    // console.log("memproses data ..");
    // prosesDataBuku()
};
// Call the function to execute the code
index();
