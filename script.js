const prompt = require("prompt-sync")();
let opcao = Number(prompt("1-data\n2-boas vindas\n-soma\npar ou impar\n escolha: "))

switch (opcao){

case 1:
console.log(new Date());
break;

case 2:
console.log("bem-vindas");
break;

case 3:
let a = Number(prompt("numero 1: "));
let b = Number(prompt("numero 2:"));
console.log("Soma = ", a+b);
break;
case 4:

let n = Number(prompt("numero 1: "));

if(n % 2 == 0){
console.log("par");


}else{
console.log("impar");
}
break;


case 5:
console.log("fim");
break;

default:
    console.log("opcao invalida");
}