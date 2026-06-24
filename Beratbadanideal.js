const prompt = require("prompt-sync")({sigint:true})

let tinggi = Number(prompt("Masukkan tinggi badan (cm): "));

let beratIdeal = (tinggi - 100) - ((tinggi - 100) * 10 / 100);

console.log("Berat badan ideal adalah " + beratIdeal + " kg");