/**
 * ให้สร้าง student 3 คน
 * โดย แต่ละคนมีข้อมูลดังนี้
 * ชื่อ อายุ ชั้นปี
 * วิชาเรียน คะแนน 3 วิชา
 * โดยคะแนนให้ random 0 - 100
 */
const randomPoint = () => Math.round(Math.random() * 100)

const studentA = {
    name: 'Ton',
    age: 50,
    year: 'Grade12',
    point: {
        math: randomPoint(),
        social: randomPoint(),
        science: randomPoint()
    }
}
const studentB = {
    name: 'Nay',
    age: 40,
    year: 'Grade12',
    point: {
        math: randomPoint(),
        social: randomPoint(),
        science: randomPoint()
    }
}
const studentC = {
    name: 'Pear',
    age: 20,
    year: 'Grade12',
    point: {
        math: randomPoint(),
        social: randomPoint(),
        science: randomPoint()
    }
}
console.log(studentA)
console.log(studentB)
console.log(studentC)
console.log(Object.keys(studentA.point))
console.log(Object.values(studentA.point))
console.log('Length: ', Object.keys(studentA.point).length)

studentA.sum = 0
for (key in studentA.point) {
    studentA.sum += studentA.point[key]
}
studentA.average = studentA.sum / Object.keys(studentA.point).length
studentA.average = +studentA.average.toFixed(2)
console.log(studentA)
