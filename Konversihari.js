const prompt = require(`prompt-sync`)({sigint:true})

let jumlahhari = Number(prompt("Masukkan jumlah hari: "));

let tahun = Math.floor(jumlahhari / 365);
let sisa = jumlahhari % 365;

let bulan = Math.floor(sisa / 30);
let hari = sisa % 30;

console.log(`${tahun} tahun ${bulan} bulan ${hari} hari`);