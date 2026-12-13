/**
Program show result `Fizz` or `Buzz` or `FizzBuzz` or number until reach input following these 
- number modulo by 3 equal to 0 show  `Fizz`
- number modulo by 5 equal to 0 show  `Buzz`
- number modulo by 5 and 3 equal to 0 show  `FizzBuzz`
- otherwise show number
- the number start from 1 to 100 
*/
for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 && i % 5 === 0) {
        console.log('FizzBuzz')
    } else if (i % 3 === 0) {
        console.log('Fizz')
    } else if (i % 5 === 0) {
        console.log('Buzz')
    } else {
        console.log(i)
    }
}