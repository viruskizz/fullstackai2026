/**
 * สร้าง function generateList ที่รับค่า n
 * สร้าง array จำนวน n ตัว โดย สุ่มจาก 1 - n
 * แล้ว return array
 */
const generateList = (n) => {
    const list = [];
    for (let i = 1; i <= n; i++) {
        const random = Math.ceil(Math.random() * n)
        list.push(random);
    }
    return list;
}
const list = generateList(10)
console.log(list) // [1, 2, 5, 4, 3, 5, 9, 10, 7, 6]