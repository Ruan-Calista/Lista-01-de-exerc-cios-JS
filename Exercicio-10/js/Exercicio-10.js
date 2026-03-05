let numero1 = parseInt(Math.random()*101);
let numero2 = parseInt(Math.random()*101);
console.log(numero1,numero2)

let menorque100;
let maiorque100;
console.log(menorque100,maiorque100)


document.getElementById('elNumero1').textContent = `Número 1 sorteado: ${numero1}`

document.getElementById('elNumero2').textContent = `Número 2 sorteado: ${numero2}`


if (numero1 + numero2 <= 100){
    menor100 = (numero1 + numero2) * 3
    document.getElementById('elMenorque100').textContent = `Soma menor ou igual a 100: (${numero1} + ${numero2}) x 3 = ${menor100}`;
}


else {
    maior100 = (numero1 + numero2) * 5
    document.getElementById('elMaiorque100').textContent = `Soma maior que 100: (${numero1} + ${numero2}) x 5 = ${maior100}`
}