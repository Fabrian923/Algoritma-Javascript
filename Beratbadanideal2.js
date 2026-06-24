const prompt = require(`prompt-sync`)({sigint:true})

let tinggi = Number(prompt("Masukkan tinggi badan (cm): "));
let berat = Number(prompt("Masukkan berat badan (kg): "));

let beratIdeal = (tinggi - 100) - ((tinggi - 100) * 10 / 100);

if (berat >= beratIdeal - 2 && berat <= beratIdeal + 2) {
    console.log("Ideal");
} else {
    console.log("Tidak ideal");
}