/**
 * สร้าง function onlyEven
 * ให้ array ใหม่ โดยจะเลือกเฉพาะเลขคู่
 * ห้ามใช้  built-in function
 */
const generateList = (n) => {
    const list = [];
    for (let i = 1; i <= n; i++) {
        const random = Math.ceil(Math.random() * n)
        list.push(random);
    }
    return list;
}

const onlyEven = (list) => {
    const l = []
    for (let el of list) {
        if (el % 2 === 0) {
            l.push(el)
        }
    }
    return l;
}

let list =  generateList(10);
console.log(list)
list = onlyEven(list)
console.log(list) // [2, 4, 6, 10]