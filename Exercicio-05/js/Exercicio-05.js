let base = parseInt(Math.random()*31);
console.log(base);

let altura = parseInt(Math.random()*31);
console.log(altura);

let area = (base * altura)/2;
console.log(area);

document.getElementById("elBase").textContent = `Base: ${base}`;

document.getElementById("elAltura").textContent = `Altura: ${altura}`;

document.getElementById("elArea").textContent = `Área: ${area}`;