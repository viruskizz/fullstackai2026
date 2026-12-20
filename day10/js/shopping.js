const baseUrl = 'https://fakestoreapi.com'
// fetch(`https://fakestoreapi.com/products`)
fetch(`${baseUrl}/products`)
    .then(response => {
        // console.log(response)
        return response.json()
    }).then(data => {
        console.log('size: ', data.length);
        console.log(data[0])
        let total;
        // หาราคารวมทั้งหมดของสินค้า
        total = data.reduce((prev, cur) => prev + cur.price, 0)
        console.log('Total', total)
        // เลือกเฉพาะสินค้า rating มากกว่า 3
        // แสดงผลลัพธ์เฉพาะ title, price, rating
        let items = data
            .filter(d => d.rating.rate > 3)
            .map(item => ({
                title: item.title,
                price: item.price,
                rating: item.rating.rate,
            })
        )
        console.log(items)
    })
