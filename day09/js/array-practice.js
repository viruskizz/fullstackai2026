/**
  สร้าง function เพื่อสร้าง array ตามจำนวน โดยเริ่มตั้งแต่  1 - n
  โดยที่ n คือ parameter ที่ส่งเข้าใน function
  แล้ว return array ใหม่

  สร้าง function เปลี่ยน array โดยเพิ่มค่าตาม parameter x
  แล้ว return array ใหม่

  สร้าง function divArray โดยหารค่าตาม parameter x
  แล้ว return array ใหม่
  ให้ใช้คำสั่ง for...of
 */
const generateArray = (n) => {
    const list = [];
    for (let i = 1; i <= n; i++) {
        list.push(i);
    }
    return list;
}

const powerArray = (list, x) => {
    for (i = 0; i < list.length; i++) {
        list[i] *= x;
    }
    return list;
}

const subArray = (list, x) => {
    const l = []
    for (let el of list) {
        const v = el / x
        l.push(v)
    }
    // for (i = 0; i < list.length; i++) {
    //     list[i] /= x;
    // }
    return l;
}

let list = generateArray(5) // [1, 2, 3, 4, 5 ]
console.log(list)
list = powerArray(list, 2) // [2, 4, 6, 8, 10]
console.log(list)

list = subArray(list, 10) // [0.2, 0.4, 0.6, 0.8, 1]
console.log('subArray:', list)