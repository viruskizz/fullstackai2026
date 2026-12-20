const baseUrl = 'https://fakestoreapi.com'
// fetch(`https://fakestoreapi.com/products`)
// fetch(`${baseUrl}/products`)
//     .then(response => {
//         return response.json()
//     }).then(data => {
//         console.log('size: ', data.length);
//         console.log(data[0])
//     }).catch(e => {
//         console.log(e)
//     }) 

try {
    const response = await fetch(`${baseUrl}/products`);
    const data = await response.json()
    console.log('size: ', data.length);
    console.log(data[0])
} catch (e) {
    console.log('Error', e)
}
