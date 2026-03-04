let horastrabalhadas = parseInt (Math.random()*251);
console.log(horastrabalhadas);

let dependentes = parseInt (Math.random()*7);
console.log(dependentes);

let salariofuncionario = (horastrabalhadas * 168) + (dependentes * 80);
console.log(salariofuncionario);

let inss = salariofuncionario * 0.085;
console.log(inss);

let ir = salariofuncionario * 0.05;
console.log(ir);

let salariofinal = salariofuncionario - inss - ir;
console.log(salariofinal)


document.getElementById("elSalarioFuncionario").textContent = `Salário Funcionário: ${salariofuncionario.toFixed(2)}`;

document.getElementById("elHorasTrabalhadas").textContent = `Horas Trabalhadas: ${horastrabalhadas}`;

document.getElementById("elINSS").textContent = `INSS: ${inss.toFixed(2)}`;

document.getElementById("elIR").textContent = `IR: ${ir.toFixed(2)}`;

document.getElementById("elSalarioFinal").textContent = `Salário Final: ${salariofinal.toFixed(2)}`;

document.getElementById("elDependentes").textContent = `Dependentes: ${dependentes}`;

