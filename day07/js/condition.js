console.log('index');
console.log('Z' > 'A');
console.log('Z' > 'z');
console.log('1' == 1); // 1 == 1
console.log('1' === 1); // compare type also

// let value = prompt("input years:");
// if (value > 2026) {
//     alert("this is future")
// } else {
//     alert("this is past")
// }

// รับข้อมูลจากผู้ใช้ แล้วเป็น alert ว่า เลขคู่ หรือ เลขคี่
// ถ้าเป็นเลขคู่ alert "even"
// ถ้าเป็นเลขคี่ alert "odd"
// ถ้าใส่สิ่งที่ไม่ใช่ตัวเลข ให้บอก Error
// test case simulation

// simple test
// 2 -> even
// 3 -> odd
// 4 -> even
// 5 -> odd

// edge test
// 0 -> even
// "" -> Error
// aaa -> Error
// 12aa -> Error
// 12.1 -> Error

/// solution
// ถ้าเป้นเลขคู่ alert "even"
// if value % 2 == 0 is even
// if value % 2 == 1 is odd

let input = prompt("Input Number:");
// input = Number.parseInt(input)
input = Number(input)
if (Number.isNaN(input)) {
    alert("Error")
} else{
    if (input % 2 === 0) {
        alert("Even")
    } else {
        alert("Odd")
    }
}