const prompt = require(`prompt-sync`)({sigint:true})

let a = Number(prompt("Masukkan bilangan pertama: "));
let b = Number(prompt("Masukkan bilangan kedua: "));
let c = Number(prompt("Masukkan bilangan ketiga: "));

let temp;

if (a > b) {
    temp = a;
    a = b;
    b = temp;
}

if (a > c) {
    temp = a;
    a = c;
    c = temp;
}

if (b > c) {
    temp = b;
    b = c;
    c = temp;
}

console.log("Urutan dari kecil ke besar:");
console.log(a);
console.log(b);
console.log(c);