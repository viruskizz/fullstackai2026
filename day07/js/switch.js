/**
 * MATH
 */
const PI = Math.PI;
console.log(`PI is ${PI}`)
console.log(Math.round(PI))
console.log(Math.ceil(PI))
console.log(Math.floor(PI))
console.log(Math.pow(2, 3))
const ran = Math.random();
console.log(Math.round(ran * 100))
const nb = Math.round(ran * 100);
const ex = nb % 3;
switch (ex) {
    case 0:
        alert(`${nb}: Even`)
        break;
    case 1:
        alert(`${nb}: Odd`)
        break;
    default:
        alert(`${nb}: Error`);
        break;
}