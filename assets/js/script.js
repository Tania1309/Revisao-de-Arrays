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
    if (numero2 > 10) {
        dez = numero2
        console.log("Números maiores que 10:", numero2)
    }
}

/*Atividade 6 */
let notasList = []
let somaMedia = 0
for (let i = 0; i < 4; i++) {
    let notas = Number(prompt("Digite a " + (i + 1) + "º nota:"));
    notasList.push(notas)
    somaMedia += notas
}
let media = somaMedia / 4
console.log(notasList)
console.log("A média dos números é:", media);

/*Atividade 7 */
let nomeLista = [];
for (let i = 0; i < 5; i++) {
    let names = prompt("Digite o " + (i + 1) + "º nome:");
    nomeLista.push(names)
}

console.log(nomeLista)
let exist = prompt("Digite um nome para verificar se ele está na lista:")
if (nomeLista.includes(exist)) {
    console.log("O nome está na lista.")
} else {
    console.log("O nome não está na lista.")
}
/*Atividade 8 */
let listNum = [];

for (let i = 0; i < 5; i++) {
    let num = Number(prompt("Digite o " + (i + 1) + "º número:"))
    listNum.push(num)
}

for (let i = listNum.length - 1; i >= 0; i--) {
    console.log(listNum[i]);
}

/*Atividade 9 */
let nomesLista = []
for (let i = 0; i < 5; i++) {
    let nomes1 = prompt("Digite o " + (i + 1) + "º nome:");
    nomesLista.push(nomes1);
}
console.log(nomesLista);

/*Atividade 10 */
let numerosLista = []
for (let i = 0; i < 5; i++) {
    let nomes2 = Number(prompt("Digite o " + (i + 1) + "º número:"));
    numerosLista.unshift(nomes2);
}
console.log(numerosLista);

/*Atividade 11 */
let maisnomes = ["Ana", "Tania", "Nina", "Bet"]
console.log(maisnomes);
maisnomes.pop('Bet')
console.log(maisnomes);

/*Atividade 12 */
let listfruit = ["Banana", "Manga", "Uva", "Laranja", "Maça"]
console.log(listfruit)
listfruit.shift('Banana')
console.log(listfruit)

/*Atividade 13 */
let nada = [];
for (let i = 0; i < 3; i++) {
    let nome = prompt("Digite o " + (i + 1) + "º nome:");
    nada.push(nome)
}


for (let i = 0; i < 3; i++) {
    let nome = prompt("Digite o " + (i + 1) + "º nome:");
    nada.unshift(nome)
}

nada.shift()
nada.pop()

console.log(nada)
