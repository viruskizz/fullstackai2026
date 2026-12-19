/**
 ดึงข้อมูลจาก Ghibli JSON แล้วนำมาประมวลผลตามนี้
 - คัดเลือก หนังที่มีคะแนนมากกว่า 80 คะแนน
 - เรียงลำดับจากคะแนนมากไปน้อย
 - แสดงผลเฉพะชื่อหนัง คะแนน และ ปี
 */
const films = require('./data/films.json')
console.log('total:', films.length);
// console.log(films[0])
// const populars = films.filter(f => {
//     console.log(f)
//     return  +f.rt_score > 80
// })
let populars = films.filter(f => +f.rt_score > 80)
console.log(populars.length)
populars = populars.sort((a, b) => b.rt_score - a.rt_score)
populars.forEach(p => {
    console.log(p.title, p.rt_score, p.release_date)
})
// const output = populars.map(p => {
//     return {
//         title: p.title,
//         rt_score: p.rt_score,
//         release_date: p.release_date
//     }
// })
const output = populars.map(p => ({
    title: p.title,
    rt_score: p.rt_score,
    release_date: p.release_date
}))
console.log(output)