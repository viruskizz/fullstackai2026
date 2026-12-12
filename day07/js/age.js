// เปรียบเทียบอายุ
// 0 - 22 วัยเรียน  = Student
// มากกว่า 22 ถึง 60 วัยทำงาน = Worker
// มากกว่า 60 ผู้สูงอายุ = Master
// โดยรับข้อมูลจากผู้ใช้แล้ว alert บอก
// โปรแกรมต้องบอก Error กรณี input ไม่ถูกต้อง

// edge test
// -xx -> Error 
// 0 -> Error 
// "" -> Error
// aaa -> Error
// 12aa -> Error
// 12.1 -> Error

let input = prompt("Input age:")
age = Number(input)
if (input === "" || Number.isNaN(age) || age <= 0) {
    alert("Error")
} else if (age <= 22){
    alert("Student")
} else if (age <= 60) {
    alert("worker")
} else {
    alert("Master")
}

// if (input === "") {
//     alert("Error")
// } else if (Number.isNaN(age)) {
//     alert("Error")
// } else if (age <= 0){
//     alert("Error")
// } else if (age <= 22){
//     alert("Student")
// } else if (age <= 60) {
//     alert("worker")
// } else {
//     alert("Master")
// }