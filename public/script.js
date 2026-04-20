// FIZ ESSE CÓDIGO ANTES DE LER AS OUTRAS INSTRUÇÕES

// let quantidadeFontesDeRenda = parseInt(prompt("Insira quantas fontes de renda você possui:  "));
// let quantidadeDespesas = parseInt(prompt("Insira quantas despesas você possui:  "));
// let somaFontesDeRenda = 0;
// let entrada;
// let somaDespesas = 0;
// let saidas;


// while (quantidadeDespesas < 0 || quantidadeFontesDeRenda < 0) {
//     alert("Insira valores válidos, não é possível insirir valores menores que zero!");
//     quantidadeFontesDeRenda = parseInt(prompt("Insira quantas fontes de renda você possui:  "));
//     quantidadeDespesas = parseInt(prompt("Insira quantas despesas você possui:  "));
// }

// for (let i = 0; i < quantidadeFontesDeRenda; i++) {
//     entrada = parseInt(prompt(`Quanto recebe na sua ${i+1}º fonte de renda? `))
//     somaFontesDeRenda+=entrada;
// }

// for (let i = 0; i < quantidadeDespesas; i++) {
//     saidas = parseInt(prompt(`Quanto gasta na sua ${i+1}º despesa? `));
//     somaDespesas+=saidas;
// }

// let balancoFinal = somaFontesDeRenda - somaDespesas;

// console.log(`Atualmente está entrando:\n${somaFontesDeRenda}\nAtualmente está saindo:\n${somaDespesas}\nNo balanço final, você fica com:\n${balancoFinal}`);

// if (balancoFinal < 0) {
//     alert("Você está no negativo, temos que melhorar isso urgentemente!!");
// } else if (balancoFinal == 0){
//     alert("Você está no 0 a 0, temos que melhorar isso ai!");
// } else {
//     alert("Você está no positivo, parabéns!");
//}

// CODIGO CERTO:

nomeUsuario = prompt("Insira seu nome:");

while (!isNaN((Number(nomeUsuario)))) {
    nomeUsuario = prompt("Insria um nome válido, qual seu nome??");
}

rendaMensal = parseFloat(prompt("Qual sua renda mensal?"))

while (isNaN(rendaMensal)) {
    rendaMensal = parseFloat(prompt("Insira um valor válido, qual sua renda mensal?"))
}

quantidadeDeDespesas = parseInt(prompt("Quantas despesas você tem?"))

while (isNaN(quantidadeDeDespesas)) {
    quantidadeDeDespesas = parseInt(prompt("Insira um valor válido, quantas despesas você tem?"))
}

if (quantidadeDeDespesas < 1) {
    quantidadeDeDespesas = 1;
} else if (quantidadeDeDespesas > 5) {
    quantidadeDeDespesas = 5;
}

let soma = 0;
let saidas;

for (let index = 0; index < quantidadeDeDespesas; index++) {
    if (quantidadeDeDespesas == 1) {
        saidas = parseFloat(prompt(`Quanto é sua despesa?`));
        while (isNaN(saidas)) {
            saidas = parseFloat(prompt("Insira um valor válido, quanto é sua saida?"));
        }
    } else if (quantidadeDeDespesas > 1 && quantidadeDeDespesas < 6) {
        saidas = parseFloat(prompt(`Quanto é sua ${index + 1}º despesa?`));
        while (isNaN(saidas)) {
            saidas = parseFloat(prompt(`Insira um valor válido! Quanto é sua ${index + 1}º despesa?`));
        }
    }
    soma+=saidas;
}

let sobra = rendaMensal - soma;
let mensagem;

if (soma > rendaMensal) {
    mensagem = "⚠️ Atenção: você gastou mais do que ganhou."
    alert(mensagem)
} else if (((sobra/rendaMensal)*100)>30) {
    mensagem = "✅ Ótimo: boa margem de sobra."
    alert(mensagem)
} else {
    mensagem = "🙂 Ok: dá para melhorar a sobra."
    alert(mensagem)
}

console.log(`${nomeUsuario}\nRenda: R$${rendaMensal.toFixed(2)}\nTotal despesas R$${soma.toFixed(2)}\nSobra: R$${sobra.toFixed(2)}\n${mensagem}`);