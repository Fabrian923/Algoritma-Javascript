const prompt = require(`prompt-sync`)({sigint:true})

let karakter = prompt("Masukkan sebuah karakter: ");

let angka;

if (
    karakter == "0" ||
    karakter == "1" ||
    karakter == "2" ||
    karakter == "3" ||
    karakter == "4" ||
    karakter == "5" ||
    karakter == "6" ||
    karakter == "7" ||
    karakter == "8" ||
    karakter == "9"
) {
    angka = Number(karakter);
} else {
    angka = -99;
}

console.log("Nilai integer = " + angka);