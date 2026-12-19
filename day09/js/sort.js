/**
 * สร้าง function sorting
 * โดยเรียงลำดับจากน้อยไปมาก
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
const sorting = (list) => {
    for (let i = 0; i < list.length; i++) {
        for (let j = i + 1; j < list.length; j++) {
            if (list[i] > list[j]) {
                const tmp = list[j]
                list[j] = list[i]
                list[i] = tmp
            }
        } 
    }
    return list
}

let list =  [1, 2, 5, 4, 3, 5, 9, 10, 7, 6]
list = sorting(list)
console.log(list) // [1, 2, 3, 4, 5, 5, 6, 7, 9, 10]
let list2 = generateList(10);
console.log(list2)
console.log(list2.sort())