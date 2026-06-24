const prompt = require(`prompt-sync`)({sigint:true})

let totalBelanja = Number(prompt("Masukkan total belanja: "));
let diskon = 0;
let totalBayar;

if (totalBelanja > 100000) {
    diskon = totalBelanja * 10 / 100;
}

totalBayar = totalBelanja - diskon;

console.log("Diskon: Rp" + diskon);
console.log("Total yang harus dibayar: Rp" + totalBayar);