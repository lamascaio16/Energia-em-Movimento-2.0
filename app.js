function calcular() {
    let razao = 224;
    let metro = 100;

    const n1 = parseFloat(document.getElementById('num1').value);

    const soma = n1 * razao / metro;


    document.getElementById('resultado').textContent = isNaN(soma) ? "Entrada inválida" : soma;
}


function calcular2() {
    let força = 100
    const n2 = parseFloat(document.getElementById('num2').value);

    const conta2 = n2 * força;


    document.getElementById('resultado2').textContent = isNaN(conta2) ? "Entrada inválida" : conta2;
}


function calcular3() {
    const n3 = parseFloat(document.getElementById('num3').value);
    const n4 = parseFloat(document.getElementById('num4').value);

    const conta3 = n3 / n4;
    document.getElementById('resultado3').textContent = isNaN(conta3) ? "Entrada inválida" : conta3;
}