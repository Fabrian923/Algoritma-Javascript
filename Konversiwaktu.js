const prompt = require(`prompt-sync`)({sigint:true})

let detik = prompt("Masukkan detik: ")

let hari = Math.floor(detik / 86400);
detik = detik % 86400;

let jam = Math.floor(detik / 3600);
detik = detik % 3600;

let menit = Math.floor(detik / 60);
detik = detik % 60;

console.log(hari + " hari " + jam + " jam " + menit + " menit " + detik + " detik");