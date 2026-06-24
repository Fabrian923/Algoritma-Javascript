const prompt = require(`prompt-sync`)({sigint:true})

let hari1 = Number(prompt("Masukkan hari pertama: "));
let bulan1 = Number(prompt("Masukkan bulan pertama: "));
let tahun1 = Number(prompt("Masukkan tahun pertama: "));

let hari2 = Number(prompt("Masukkan hari kedua: "));
let bulan2 = Number(prompt("Masukkan bulan kedua: "));
let tahun2 = Number(prompt("Masukkan tahun kedua: "));

let totalHari1 = (tahun1 * 365) + (bulan1 * 30) + hari1;
let totalHari2 = (tahun2 * 365) + (bulan2 * 30) + hari2;

let selisih = totalHari2 - totalHari1;

if (selisih < 0) {
    selisih = selisih * -1;
}

let tahun = parseInt(selisih / 365);
let sisa = selisih % 365;

let bulan = parseInt(sisa / 30);
let hari = sisa % 30;

console.log(
    tahun + " tahun " +
    bulan + " bulan " +
    hari + " hari"
);