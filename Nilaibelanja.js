const prompt = require(`prompt-sync`)({sigint:true})

let belanja = Number(prompt("Masukkan nilai belanja: "));

let hasil = belanja - (belanja % 25);

console.log("Nilai setelah dibulatkan: Rp" + hasil);