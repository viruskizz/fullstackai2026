/**
 * รับคะแนนนักเรียนจากผู้ใช้ 0 - 100
 * 100 - 80 > A
 * 79 - 70  > B
 * 69 - 60  > C
 * 59 - 50  > D
 * 49 - 00  > F
 * อื่นๆ ถือว่า Error
 */
let input = prompt("Input point:")
console.log(input)
point = Number(input)
if (input === "" ||
    input === null ||
    Number.isNaN(point) ||
    point < 0 ||
    point > 100
) {
    alert("Error")
} else {
    if (point >= 80) {
        alert('A')
    } else if (point >= 70) {
        alert('B')
    } else if (point >= 60) {
        alert('C')
    } else if (point >= 50) {
        alert('D')
    } else {
        alert('F')
    }
}