let peso = document.getElementById("peso").value;
let altura = document.getElementById("altura").value;
let res = document.getElementById("res");

function calcularIMC() {
    let peso = Number(document.getElementById("peso").value);
    let altura = Number(document.getElementById("altura").value);

    let imc = peso / (altura * altura);
    
    if (imc < 18.5) {
        document.getElementById('res').innerHTML = 'Seu IMC é: ' + imc.toFixed(2) + ' - Abaixo do peso';
    } else if (imc >=18.5 && imc < 24.9) {
        document.getElementById('res').innerHTML = 'Seu IMC é: ' + imc.toFixed(2) + ' - Peso normal';
    } else if (imc >= 25 && imc < 29.9) {
        document.getElementById('res').innerHTML = 'Seu IMC é: ' + imc.toFixed(2) + ' - Sobrepeso';
    } else if (imc >= 30 && imc < 34.9) {
        document.getElementById('res').innerHTML = 'Seu IMC é: ' + imc.toFixed(2) + ' - Obesidade grau I';
    } else if (imc >= 35 && imc < 39.9) {
        document.getElementById('res').innerHTML = 'Seu IMC é: ' + imc.toFixed(2) + ' - Obesidade grau II';
    } else if (imc >= 40) {
        document.getElementById('res').innerHTML = 'Seu IMC é: ' + imc.toFixed(2) + ' - Obesidade grau III';
    } else {
        document.getElementById('res').innerHTML = 'Por favor, insira valores válidos para peso e altura.';
    }
    
}