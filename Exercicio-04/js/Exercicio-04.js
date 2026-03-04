let calcas = parseInt(Math.random()*201);
console.log(calcas);

let comissao = calcas * 35;
console.log(comissao);

let salario = 1500 + comissao;
console.log(salario);

document.getElementById("elSalario").textContent = `Sálario Total: R$ ${salario}`;

document.getElementById("elComissao").textContent = `Comissão: ${comissao}`;

document.getElementById("elCalca").textContent = `Calças: ${calcas}`;