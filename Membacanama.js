const prompt =  require(`prompt-sync`)({sigint:true})

let nama = prompt("Masukkan nama karyawan: ");
let golongan = prompt("Masukkan golongan (A/B/C/D): ").toUpperCase();
let jam = Number(prompt("Masukkan jumlah jam kerja: "));

let upahPerJam = 0;

if (golongan == "A") {
    upahPerJam = 4000;
} else if (golongan == "B") {
    upahPerJam = 5000;
} else if (golongan == "C") {
    upahPerJam = 6000;
} else if (golongan == "D") {
    upahPerJam = 7500;
} else {
    console.log("Golongan tidak valid");
}

let gaji;

if (jam <= 48) {
    gaji = jam * upahPerJam;
} else {
    let lembur = jam - 48;
    gaji = (48 * upahPerJam) + (lembur * 3000);
}

console.log("Nama Karyawan : " + nama);
console.log("Golongan      : " + golongan);
console.log("Jam Kerja     : " + jam);
console.log("Total Gaji    : Rp" + gaji);