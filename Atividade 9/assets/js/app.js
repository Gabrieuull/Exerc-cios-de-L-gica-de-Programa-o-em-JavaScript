
let soma = 0;
let numero = Number(prompt("Digite um número (0 encerra):"));

while (numero !== 0) {
    soma = soma + numero;
    numero = Number(prompt("Digite outro número (0 encerra):"));
}

document.writeln("Soma total: " + soma + "<br>");
