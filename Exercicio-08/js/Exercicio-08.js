let A = parseInt(Math.random()*201);
let B = parseInt(Math.random()*51);
let C = parseInt(Math.random()*31);
let X = parseInt(Math.random()*11);
let equacao = A*(X**2) + (B*X) + C;

console.log(A);
console.log(B);
console.log(C);
console.log(X);

document.getElementById("elementoA").textContent = `O valor de A: ${A}`;

document.getElementById("elementoB").textContent = `O valor de B: ${B}`;

document.getElementById("elementoC").textContent = `O valor de C: ${C}`;

document.getElementById("elementoX").textContent = `O valor de X: ${X}`;

document.getElementById("elementoEquacao").textContent = `Resultado Equação: ${equacao}`;