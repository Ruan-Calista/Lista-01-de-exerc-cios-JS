let nota1 = parseInt(Math.random()*11);
let nota2 = parseInt(Math.random()*11);
let nota3 = parseInt(Math.random()*11);
let nota4 = parseInt(Math.random()*11);
let medianotas = (nota1 + nota2 + nota3 + nota4) / 4;

console.log(nota1,nota2,nota3,nota4);
console.log(medianotas);


document.getElementById("elNota1").textContent = `Nota 1: ${nota1}`;

document.getElementById("elNota2").textContent = `Nota 2: ${nota2}`;

document.getElementById("elNota3").textContent = `Nota 3: ${nota3}`;

document.getElementById("elNota4").textContent = `Nota 4: ${nota4}`;

document.getElementById("elMediaNotas").textContent = `Média Notas: ${medianotas}`;

