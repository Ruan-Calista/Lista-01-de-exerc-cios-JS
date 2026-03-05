let peso = parseInt(Math.random()*201);
console.log(peso);

let emagreceu = peso - (peso*0.2);
let engordou = peso + (peso*0.2);
console.log(emagreceu,engordou);

document.getElementById("elPeso").textContent = `Peso: ${peso}`;

document.getElementById("elPesoPerdido").textContent = `Emagreceu: ${emagreceu}`;

document.getElementById("elPesoGanho").textContent = `Engordou: ${engordou}`;