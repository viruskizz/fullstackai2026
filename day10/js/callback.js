console.log("Start");

let data = []
setTimeout(() => {
    // list items
    data.push(...['Playstation', 'Nintendo Swtich'])
    console.log('total items: ', data.length)
    setTimeout(() => {
        const prices = [1000, 500];
        console.log('total prices: ', prices[0] + prices[1])
        setTimeout(() => {
            const comment = ['very good', 'nice'];
            console.log(comment)
            setTimeout(() => {
                const users = ['ton', 'Nay'];
                console.log(users)
                setTimeout(() => {
                    const users = ['ton', 'Nay'];
                    console.log(users)
                    setTimeout(() => {
                        const users = ['ton', 'Nay'];
                        console.log(users)
                        setTimeout(() => {
                            const users = ['ton', 'Nay'];
                            console.log(users)
                            setTimeout(() => {
                                const users = ['ton', 'Nay'];
                                console.log(users)
                            }, 3000)
                        }, 3000)
                    }, 3000)
                }, 3000)
            }, 3000)
        }, 3000)
    }, 3000)
}, 3000);

console.log("End");