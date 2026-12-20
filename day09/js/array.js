// contain same type
let intial = [];
const fruits = ['apple', 'banana', 'orange'];

// Bad practice
const anything = [
    'Ton',
    29,
    {country: 'Thailand'},
    true,
    function () { console.log('Hi') }
];
console.log(fruits)
console.log(fruits[0])
console.log('fruits[99]:', fruits[99])
console.log('fruits[-1]:', fruits[-1])
console.log('size:', fruits.length)
console.log('last index:', fruits[fruits.length - 1])
fruits[0] = 'mongo'
console.log(fruits)
fruits.push('grape')
fruits.unshift('lemon')
console.log('add new element: ', fruits)
fruits.shift()
fruits.pop()
console.log('remove element: ', fruits)

anything[4]()

const students = [
    {name: 'Ton', age: 18},
    {name: 'Nay', age: 17},
];
console.log(students[0].name);

for (let fruit of fruits) {
  console.log( fruit );
}