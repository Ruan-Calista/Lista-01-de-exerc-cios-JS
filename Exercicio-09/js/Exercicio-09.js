let numero = parseInt(Math.random()*101);
let par;
let impar;
console.log(numero, par, impar);


if (numero % 2 === 0 ){
    par = numero ** 2
    document.getElementById('elPar').textContent = `Número par ao quadrado = ${par}`;
}


else {
    impar = numero ** 3
    document.getElementById('elImpar').textContent = `Número ímpar ao cubo = ${impar}`;
}

document.getElementById('elNumero').textContent = `Número = ${numero}`;


