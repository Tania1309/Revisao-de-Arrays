/* Atividade 1 */
let nameList = []
for (let i = 0; i <= 4; i++) {
    let nome = prompt("Digite o " + (i + 1) + "º nome:");
    nameList.push(nome)
}
console.log(nameList)
alert("Os nomes digitados foram:\n" + nameList.join(", "));

/*Atividade 2 */
let somaList = []
let somar = 0
for (let i = 0; i <= 4; i++) {
    let soma = Number(prompt("Digite o " + (i + 1) + "º número:"));
    somaList.push(soma)
    somar = somar + somaList[i]
}
console.log(somaList)
console.log(somar)

/*Atividade 3 */
let maiorList = []
let maior = 0
for (let i = 0; i <= 4; i++) {
    let numero = Number(prompt("Digite o " + (i + 1) + "º número:"));
    maiorList.push(numero)
    if (numero > maior) {
        maior = numero
    }
}
console.log(maiorList)
console.log("O maior número digitado é:", maior)

/*Atividade 4 */
let parList = []
let par = 0
for (let i = 0; i <= 5; i++) {
    let numero1 = Number(prompt("Digite o " + (i + 1) + "º número:"));
    parList.push(numero1)
    if (numero1 % 2 == 0) {
        console.log("Números pares:", numero1)
    }
}
/*Atividade 5 */
let maiorqDez = []
let dez = 0
for (let i = 0; i <= 7; i++) {
    let numero2 = Number(prompt("Digite o " + (i + 1) + "º número:"));
    maiorqDez.push(numero2)
    if (numero2 > 10){
        dez = numero2
        console.log("Números maiores que 10:", numero2)
    }
}
/*Atividade 6 */
/*Atividade 7 */
/*Atividade 8 */
/*Atividade 9 */
/*Atividade 10 */
/*Atividade 11 */
/*Atividade 12 */
/*Atividade 13 */