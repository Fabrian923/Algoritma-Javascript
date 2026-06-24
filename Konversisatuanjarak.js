const prompt = require(`prompt-sync`)({sigint:true})

let x = Number(prompt("Masukkan jarak dalam cm: "));

let km = parseInt(x / 100000);
let sisa = x % 100000;

let meter = parseInt(sisa / 100);
let cm = sisa % 100;

console.log(km + " km");
console.log(meter + " m");
console.log(cm + " cm");