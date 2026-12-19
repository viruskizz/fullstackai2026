/**
 * allow only buildin function
 * disallow for..of  for...
 * ให้สร้าง array of number ขนาด 100 ตัว
 * แล้วสร้าง array ใหม่ โดยเลือกเฉพาะค่าที่ต่ำกว่าค่าเฉลี่ย 
 * แล้วแสดง array ใหม่
 * - array โดยเรียงลำดับจากน้อยไปมาก
 * - ขนาด
 * - ผลรวม
 * example
   input [10, 2, 5, 4, 3, 6, 8, 7, 9, 1]
   avg: 5.5
   display:
   - [1, 2, 3, 4, 5]
   - size 5
   - 15
 */
const generateList = (n) => {
    const list = [];
    for (let i = 1; i <= n; i++) {
        const random = Math.ceil(Math.random() * n)
        list.push(random);
    }
    return list;
}
const averageList = (list) => {
    const sum = list.reduce((prev, cur) => prev + cur, 0)
    const size = list.length
    return sum / size
}
const list = generateList(10);
const avg = averageList(list)
console.log('before:', list)
console.log('avg:', avg)
const lowlist = list.filter((el) => {
    return el < avg
})
console.log('after:', lowlist.sort())
console.log('size:', lowlist.length)
console.log('sum:', lowlist.reduce((prev, cur) => prev + cur, 0))
