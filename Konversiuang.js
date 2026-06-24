const prompt = require(`prompt-sync`)({sigint:true})

let uang = Number(prompt("Masukkan jumlah uang (kelipatan 25): "));

let rp1000 = parseInt(uang / 1000);
uang = uang % 1000;

let rp500 = parseInt(uang / 500);
uang = uang % 500;

let rp100 = parseInt(uang / 100);
uang = uang % 100;

let rp50 = parseInt(uang / 50);
uang = uang % 50;

let rp25 = parseInt(uang / 25);

console.log("Pecahan Rp1000 :", rp1000);
console.log("Pecahan Rp500  :", rp500);
console.log("Pecahan Rp100  :", rp100);
console.log("Pecahan Rp50   :", rp50);
console.log("Pecahan Rp25   :", rp25);