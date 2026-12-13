// for(let i = 0; i < 10; i++) {
//     console.log(i)
// }

const printNumber = (n) => {
    // console.log(n);
    if (n === 0) {
        return;
    }
    printNumber(n - 1)
    console.log(n);
}

printNumber(10);