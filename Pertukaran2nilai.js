const prompt = require(`prompt-sync`)({sigint:true})

let x = Number(prompt("Masukkan nilai x: "));
let y = Number(prompt("Masukkan nilai y: "));

let sementara = x;

x = y;
y = sementara;

console.log("x =", x);
console.log("y =", y);