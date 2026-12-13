/**
 * Think about loop
 * จุดเริ้มต้น
 * การเงื่อนไขการทำงาน loop
 * การเงื่อนไขการออกจาก loop
 * การเปลี่ยนแปลงของเงื่อนไข
 */
let i = 10000
while (i != 1) {
    console.log(i)
    console.log('Ton')
    if (i % 2 == 0) {
        i = i / 2;
    } else {
        i = i * 3 + 1
    }
}
console.log(i)
console.log('End')
for (let j = 0; j <= 10; j++) {
    console.log(j)
    console.log('Nay')
}

for(let i = 0; i < 10; i++) {
    if (i === 5) {
        continue
    }
    if (i === 8) {
        break;
    }
    console.log(i)
}