const prompt = require(`prompt-sync`)({sigint:true})

let x = Number(prompt("Masukkan nilai x: "));
let y = Number(prompt("Masukkan nilai y: "));
let z = Number(prompt("Masukkan nilai z: "));

let sementara = x;

x = y;
y = z;
z = sementara;

console.log("x =", x);
console.log("y =", y);
console.log("z =", z);