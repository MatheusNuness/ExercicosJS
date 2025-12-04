function VerificarNumero() {
    let numero = Number(prompt("Digite um número: "));

    if (numero > 0) {
        alert("O número é positivo.");
    } else if (numero < 0) {
        alert("O número é negativo.");
    } else {
        alert("O número é zero.");
    }
}

function VerificarMaioridade() {
    let idade = Number(prompt("Digite sua idade: "));

    if (idade >= 18) {
        alert("Você é maior de idade.");
    } else {
        alert("Você é menor de idade.");
    }
}

function VerificarParImpar() {
    let numero = Number(prompt("Digite um número: "));

    if (numero % 2 === 0) {
        alert("O número é par.");
    } else {
        alert("O numero é ímpar.");
    }
}

function CompararNumeros() {
    let numero1 = Number(prompt("Digite o primeiro número: "));
    let numero2 = Number(prompt("Digite o segundo número: "));
    if (numero1 > numero2) {
        alert("O primeiro número é maior.");
    } else if (numero2 > numero1) {
        alert("O segundo número é maior.");
    } else {
        alert("Os dois números são iguais.");
    }
}

function VerificarNota() {
    let nota = Number(prompt("Digite a nota do aluno (0 a 10): "));
    if (nota <= 4) {
        console.log("Nota Baixa");
    } else if (nota <= 7) {
        console.log("Nota Média");
    } else {
        console.log("Nota Alta");
    }

    console.log("A nota é: " + nota);
}

function CalcularIMC() {
    let peso = Number(prompt("Digite seu peso em kg: "));
    let altura = Number(prompt("Digite sua altura em metros: "));

    let imc = peso / (altura * altura);

    console.log("Seu IMC é: " + imc.toFixed(2));

    if (imc < 18.5) {
        console.log("Abaixo do peso");
    } else if (imc < 24.9) {
        console.log("Peso normal");
    } else {
        console.log("Acima do peso");
    }
}

function CalculadoraSimples() {
    let numero1 = Number(prompt("Digite o primeiro número: "));
    let numero2 = Number(prompt("Digite o segundo número: "));
    let operacao = prompt("Digite a operação (+, -, *, /): ");
    let resultado;

    switch (operacao) {
        case "+":
            resultado = numero1 + numero2;
            break;
        case "-":
            resultado = numero1 - numero2;
            break;
        case "*":
            resultado = numero1 * numero2;
            break;
        case "/":
            if (numero2 !== 0) {
                resultado = numero1 / numero2;
            } else {
                alert("Erro: Divisão por zero não é permitida.");
                return;
            }
    }
    console.log("O resultado é: " + resultado);
}

function DiaDaSemana() {
    let dia = Number(prompt("Digite um número de 1 a 7: "));
    let nomeDia;
    switch (dia) {
        case 1:
            nomeDia = "Domingo";
            break;
        case 2:
            nomeDia = "Segunda-feira";
            break;
        case 3:
            nomeDia = "Terça-feira";
            break;
        case 4:
            nomeDia = "Quarta-feira";
            break;
        case 5:
            nomeDia = "Quinta-feira";
            break;
        case 6:
            nomeDia = "Sexta-feira";
            break;
        case 7:
            nomeDia = "Sábado";
            break;
        default:
            nomeDia = "Número inválido";
    }
    alert("O dia da semana é: " + nomeDia);
}  

function VerificarMultiplos() {
    let numero1 = Number(prompt("Digite o primeiro número: "));
    let numero2 = Number(prompt("Digite o segundo número: "));
    if (numero1 % numero2 === 0) {
        console.log(numero1 + " é múltiplo de " + numero2);
    } else {
        console.log(numero1 + " não é múltiplo de " + numero2);
    } 
}

function SistemaLoginSimples() {
    let usuarioCadastrado = "admin";
    let senhaCadastrada = "senha123";
    let usuario = prompt("Digite o nome de usuário: ");
    let senha = prompt("Digite a senha: ");
    if (usuario === usuarioCadastrado && senha === senhaCadastrada) {
        console.log("Login bem-sucedido!");
    } else {
        console.log("Nome de usuário ou senha incorretos.");
    } 
}