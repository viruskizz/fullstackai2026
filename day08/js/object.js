// Object
let user = {
    name: 'Ton',
    age: 30,
    address: {
        country: 'Thailand'
    }
}
console.log(user.name)
console.log(user.address.country)
user.weight = 70
console.log(user.weight)
user.weight = 30
console.log(user)
delete user.age
user.hello = () => console.log('Hello Ton')
console.log(user)
user.hello()
user = {
    ...user,
    height: 170
}
user = Object.assign(user, {
    hair: 'White'
})
console.log(user)
const user2 = { type: 'Teacher' }
user = {...user, ...user2}
console.log(user)