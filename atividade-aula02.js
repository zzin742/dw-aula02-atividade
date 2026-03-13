console.log("\n== 1) Tipos primitivos ==")

const texto = "JavaScript"
const numero = 25
const booleano = true
let indefinido
const nulo = null
const numeroGigante = 999999999999999999999999999999999999999n
const simbolo = Symbol("id")

console.log(typeof texto) // string
console.log(typeof numero) // number
console.log(typeof booleano) // boolean
console.log(typeof indefinido) // undefined
console.log(typeof nulo) // object (caso histórico do JavaScript)
console.log(typeof numeroGigante) // bigint
console.log(typeof simbolo) // symbol


console.log("\n== 2) BigInt e Symbol ==")

const big = 123456789012345678901234567890n

console.log(big) // 123456789012345678901234567890n
console.log(typeof big) // bigint

const id1 = Symbol("id")
const id2 = Symbol("id")

console.log(id1 === id2) // false
console.log(typeof id1) // symbol


console.log("\n== 3) Operadores matemáticos, lógicos e comparação ==")

// matemáticos
console.log(10 + 5) // 15
console.log(8 * 2) // 16

// lógicos
console.log(true && false) // false
console.log(true || false) // true

// comparação
console.log(5 > 3) // true
console.log(10 == "10") // true
console.log(10 === "10") // false


console.log("\n== 4) Concatenação e conversão dinâmica ==")

console.log(2 + "2") // "22"
console.log(2 + (+"2")) // 4
console.log("Preço: " + 10) // "Preço: 10"


console.log("\n== 5) Escopo léxico e blocos {} ==")

{
    const dentroBloco = "Estou dentro do bloco"
    console.log(dentroBloco) // Estou dentro do bloco
}

const cidade = "Bragança"

{
    console.log(cidade) // Bragança
}

if(true){
    var vazou = "var escapou do bloco"
}

console.log(vazou) // var escapou do bloco


console.log("\n== 6) Shadowing com const ==")

const bloco = "valor"

if(true){

    console.log(bloco) // valor

    {
        const bloco = "outro valor"
        console.log(bloco) // outro valor
    }

    console.log(bloco) // valor
}

console.log(bloco) // valor


console.log("\n== 7) Imutabilidade ==")

let linguagem = "javascript"

linguagem.toUpperCase()

console.log(linguagem) // javascript

linguagem = linguagem.toUpperCase()

console.log(linguagem) // JAVASCRIPT


console.log("\n== 8) Assincronismo com setTimeout ==")

console.log("setTimeout entra na fila e roda depois do código atual") // explicação

console.log("A") // A

setTimeout(() => {
    console.log("B") // B
}, 0)

console.log("C") // C

// ordem real: A -> C -> B


setTimeout(() => {
    console.log("Timeout 0ms") // Timeout 0ms
}, 0)

setTimeout(() => {
    console.log("Timeout 100ms") // Timeout 100ms
}, 100)

console.log("Fim do código síncrono") // Fim do código síncrono