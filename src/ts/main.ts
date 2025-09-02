//• Utilizando o TypeScript e a digitação escreva duas funções: uma função de multiplicação que deve receber como resultados dois números e retornar a multiplicação deles, e uma função de saudação que deve receber um nome e retornar a concatenação “Olá “ + nome; • No repositório do curso crie uma branch chamada exercicio_ts e armaze o código TS escrito nesta branch, nos envie o link através da plataforma.

// Função de multiplicação tipada
function multiplicacao (numeroUm: number, numeroDois: number):number {
    return numeroUm * numeroDois;
}

// Função de saudação tipada

function funcaoDeSaudacao(nome: string):string {
    return "Olá" + nome;
}

console.log(multiplicacao(5, 3)); // Valor : 15
console.log(funcaoDeSaudacao("Francisco Assis")); // Olá + nome