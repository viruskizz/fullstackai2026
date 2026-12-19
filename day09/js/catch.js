console.log('>> Start')

try {
    // const movies = require('./data/movies.json')
    // console.log(movies.length)
    const z = divine(10 , 0)
    console.log('z:', z)
} catch (e) {
    console.log (e)
    // console.log ("Error")
}

console.log('>> End')

function divine(x , y) {
    if (y === 0) {
        // return undefined;
        throw Error('Y cannot be zero')
    }
    return x / y;
}