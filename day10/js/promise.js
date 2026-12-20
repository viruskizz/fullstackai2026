function sum(x, y) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (y === 0 || x === 0) {
                // throw new Error() // cannout use in promise block
                reject('number could not be zero')
            }
            // return x + y; // cannout use in promise block
            resolve(x + y)
        }, 2000)
    })
}
sum(1, 2).then(jan => {
        console.log('Jan:', jan)
        return sum(jan, 10)
    }).then(feb => {
        console.log('Feb:', feb)
        return sum(feb, 20);
    }).then(mar => {
        console.log('Mar:', mar)
        return sum(mar, 0)
    })
    .catch(e => {
        console.log('Error', e)
    })
    .finally(() => {
        console.log('Always')
    })