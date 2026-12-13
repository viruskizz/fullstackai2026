function hello(name) {
    console.log("Hello " + name)
}
hello("Nay")
hello('Ton')
console.log(`9 + 8 = ${plus(9,8)}`)
console.log(`9 - 8 = ${subtract(9,8)}`)

function plus(a, b) {
    const result = a + b;
    return result;
}
const subtract = (a, b) => {
    return a - b;
}
const multiply = (a, b) => a * b

const x = plus(1, 2);
const y = plus(10, 2);
console.log(`x = ${x}`)
console.log(`y = ${y}`)