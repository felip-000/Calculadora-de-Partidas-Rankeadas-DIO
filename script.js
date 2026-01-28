const input = require('readline-sync');
let vitorias = 0;
let derrotas = 0;
let saldo = 0;
let nivel = "*nulo*";
let check = 1;

function calcularNivel(vitorias, derrotas){
    saldo = vitorias - derrotas;
    if(saldo < 10){
        nivel = "Ferro";
    }
    else if(saldo <= 20){
        nivel = "Bronze";
    }
    else if(saldo <= 50){
        nivel = "Prata";
    }
    else if(saldo <= 80){
        nivel = "Ouro";
    }
    else if(saldo <= 90){
        nivel = "Diamante";
    }
    else if(saldo <= 100){
        nivel = "Lendário";
    }
    else{
        nivel = "Imortal";
    }
    return saldo, nivel;
}

while(check == 1){
    vitorias = input.question("Quantas vitorias? ");
    derrotas = input.question("Quantas derrotas? ");
    if(vitorias >= 0 && derrotas >= 0){
        calcularNivel(vitorias, derrotas);
        console.log("O Herói tem de saldo de " + saldo + " está no nível de " + nivel + ".");
        check = 0;
    }
    else{
        console.log("Por favor adicione valores válidos, ou seja, igual ou acima de zero");
    }
}