/*
ให้พิมพ์เลขคี่ ตั้งแต่ 0 - 100
แล้วแสดง
- ผลรวม
- จำนวนที่พิมพ์
*/
let i = 0
let count = 0
let total = 0
while (i <= 100) {
    console.log(`== ${i}: ${count}, ${total} ===`)
    if (i % 2 === 1) {
        console.log(i)
        count++
        total = total + i;
    }
    i ++;
}
console.log('Count =', count)
console.log('Total =', total)