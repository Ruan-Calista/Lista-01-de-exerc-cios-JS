let numerosorteado = parseInt(Math.random()*101);
console.log(numerosorteado);

let sucessor = numerosorteado + 1;
console.log(numerosorteado+1);

let antecessor = numerosorteado - 1;
console.log(numerosorteado-1);

let dobro = numerosorteado * 2;
console.log(numerosorteado*2);

let metade = numerosorteado/2;
console.log(numerosorteado/2);





document.getElementById("elNumeroSorteado").textContent = `Número sorteado: ${numerosorteado}`;

document.getElementById("elSucessor").textContent = ` Sucessor : ${sucessor} `;

document.getElementById("elAntecessor").textContent = ` Antecessor : ${antecessor} `;

document.getElementById("elDobro").textContent = ` Dobro : ${dobro} `;

document.getElementById("elMetade").textContent = ` Metade: ${metade} `;
