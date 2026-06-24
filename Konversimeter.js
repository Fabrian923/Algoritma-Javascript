const prompt = require(`prompt-sync`)({sigint:true})

let meter = Number(prompt("Masukkan panjang dalam meter: "));

let inci = meter / 0.0254;
let kaki = meter / 0.3048;
let yard = meter / 0.9144;

console.log("Panjang dalam inci :", inci);
console.log("Panjang dalam kaki :", kaki);
console.log("Panjang dalam yard :", yard);