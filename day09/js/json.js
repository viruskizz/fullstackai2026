const data = [
    { name: 'Ton', age: 22},
    { name: 'Nay', age: 20},
    { name: 'Night', age: 18},
]
console.log(data)
console.log('data:', typeof data)
const raw = JSON.stringify(data)
console.log(raw)
console.log('raw:', typeof raw)
const dd = JSON.parse(raw)
console.log(dd)
console.log('raw -> dd:', typeof dd)

const films = require('./data/films.json')
console.log(films[0])
console.log(typeof films)
films.forEach(f => console.log(f.director))