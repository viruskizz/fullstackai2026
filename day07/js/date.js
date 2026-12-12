/**
 * Print date of week
 * get input 1 - 31 or random
 * ถ้าหารแล้วได้วันที่ 0 ของสัปดาห์ นับว่าเป็นวันอาทิตย์
 * ถ้าหารแล้วได้วันที่ 1 ของสัปดาห์ นับว่าเป็นวันจันทร์
 * ....
 * ถ้าหารแล้วได้วันที่ 6 ของสัปดาห์ นับว่าเป็นวันเสาร์
 * อื่นๆ Error
 */
const day = Math.ceil(Math.random() * 31)
console.log(day);
const date = day % 7;
let dateString;
switch(date) {
    case 0:
        dateString = 'Sunday';
        break;
    case 1:
        dateString = 'Monday';
        break;
    case 2:
        dateString = 'Tuesday';
        break;
    case 3:
        dateString = 'Wednesday';
        break;
    case 4:
        dateString = 'Thursday';
        break;
    case 5:
        dateString = 'Friday';
        break;
    case 6:
        dateString = 'Saturday';
        break;
    default:
        break;
}
if (!dateString) {
    alert("Error")
} else {
    alert(`${day} > ${date} > ${dateString}`)
}