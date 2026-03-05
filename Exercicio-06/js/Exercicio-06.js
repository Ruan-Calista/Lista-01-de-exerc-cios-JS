let horastrabalhadas = parseInt (Math.random()*251);
console.log(horastrabalhadas);

let dependentes = parseInt (Math.random()*7);
console.log(dependentes);

let salariofuncionario = (horastrabalhadas * 168) + (dependentes * 80);
console.log(salariofuncionario);

let inss = (salariofuncionario * 0.085).toFixed(2);
console.log(inss);

let ir = (salariofuncionario * 0.05).toFixed(2);
console.log(ir);

let salariofinal = (salariofuncionario - inss - ir).toFixed(2);
console.log(salariofinal);


document.getElementById("elSalarioFuncionario").textContent = `Salário Funcionário: ${salariofuncionario}`;

document.getElementById("elHorasTrabalhadas").textContent = `Horas Trabalhadas: ${horastrabalhadas}`;

document.getElementById("elINSS").textContent = `INSS: ${inss}`;

document.getElementById("elIR").textContent = `IR: ${ir}`;

document.getElementById("elSalarioFinal").textContent = `Salário Final: ${salariofinal}`;

document.getElementById("elDependentes").textContent = `Dependentes: ${dependentes}`;

