const prompt = require(`prompt-sync`)({sigint:true})

let piksel = Number(prompt("Masukkan nilai piksel: "));

if (piksel < 0) {
    piksel = 0;
} else if (piksel > 255) {
    piksel = 255;
}

console.log("Nilai piksel setelah clipping: " + piksel);