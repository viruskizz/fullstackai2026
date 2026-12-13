console.log(`
    1
   121
  12321
 1234321
123454321
`)
const n = 5
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n - i; j++) {
        process.stdout.write(' ');
    }
    for (let k = 1; k <= i; k++) {
        process.stdout.write(`${k}`);
    }
    for (let l = i - 1; l >= 1; l--) {
        process.stdout.write(`${l}`);
    }
    process.stdout.write('\n');
}