console.log(`
    5
   45
  345
 2345
12345
`)
const n = 5
for (let i = 1; i <= n; i++) {
    for (let j = 1; j <= n; j++) {
        if (j <= n - i) {
            process.stdout.write(' ');
        } else {
            process.stdout.write(`${j}`);
        }
    }
    process.stdout.write('\n');
}