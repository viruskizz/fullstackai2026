console.log('size: 8x8')
console.log(`
* * * * 
 * * * *
* * * * 
 * * * *
* * * * 
 * * * *
* * * * 
 * * * *
`)
const n = 8
for (let i = 0; i < n; i++) {
    
    for (let j = 0; j < n; j++) {
        const odd = i % 2;
        if ((j + odd) % 2 === 0) {
            process.stdout.write('*');
        } else {
            process.stdout.write(' ');
        }
    }
    process.stdout.write('\n');
}