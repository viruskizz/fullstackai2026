const generateList = (n) => {
    const list = [];
    for (let i = 1; i <= n; i++) {
        const random = Math.ceil(Math.random() * n)
        list.push(random);
    }
    return list;
}
let x = 10;
let y = x;
console.log(x, y)
x = 5;
console.log(x, y)
const list = [1, 2, 3, 4, 5]
const l = list
console.log(list)
console.log(l)
l[0] = 10;
console.log(list)
console.log(l)
console.log('====')
let ll = list.slice()
ll[0] = 100;
console.log(list)
console.log(ll)
console.log(ll.slice(1))
console.log(ll.slice(0, 3))
list.forEach(function(value, index, array) {
    console.log(`${index}: ${value}`, array)
})
list.forEach((el, i) => {
    console.log(el)
    if (i === 3) {
        // break; // cannot break
    }
})
console.log(list.sort((a , b) => a - b))
console.log(list.sort((a , b) => b - a))
console.log(list.filter(el => el % 2 === 0))
console.log('find 2: ', list.find(el => el === 2))
console.log('find 100: ', list.find(el => el === 100))
console.log('findIndex 2: ', list.findIndex(el => el === 2))
console.log('map *2  : ', list.map(el => el * 2))
console.log('map /10 : ', list.map(el => el / 10))
let prev = 0
for (let cur of list) {
    prev += cur
}
console.log(prev)
console.log(list.reduce((prev, cur) => prev + cur, 0))