/**
 * รับคะแนนนักเรียน 5 คน
 * แล้ว ตัดเกรด ออกมา 
 * แสดงผลทีละคน
 */

let pointTon = randomPoint();
let pointNay = randomPoint();
let pointSanD = randomPoint();
let pointKit = randomPoint();
let pointNight = randomPoint();

printGrade("Ton", pointTon);
printGrade("Nay", pointNay);
printGrade("SanD", pointSanD);
printGrade("Kit", pointKit);
printGrade("Night", pointNight);

function printGrade(name, point) {
    console.log(`${name} get ${point} to be grade ${grading(point)}`)
}

function randomPoint() {
    return Math.round(Math.random() * 100);
}

function grading(point) {
    if (point >= 80) {
        return 'A'
    } else if (point >= 70) {
        return 'B'
    } else if (point >= 60) {
        return 'C'
    } else if (point >= 50) {
        return 'D'
    } else {
        return 'F'
    }
}