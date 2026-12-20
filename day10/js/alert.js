/*
ให้สร้าง function แจ้งเตือน โดยรับค่า
- msg
- time (s)
เมื่อครบเวลา ให้แสดงข้อความแจ้งเตือน
ใช้ callback setTimeout
*/

const alert = (msg, t) => {
    setTimeout(() => {
        console.log(msg)
    }, t * 1000)
}

console.log('- Start -')
alert('Finish', 5)
console.log('working... 5s')

/*
- Start -
working... 5s
Finish
*/