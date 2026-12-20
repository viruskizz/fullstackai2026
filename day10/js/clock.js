console.log('Clock')

setTime()
let intervalId;

function stop() {
    clearInterval(intervalId)
    intervalId = null
}

function start() {
    intervalId = setInterval(() => {
        setTime()
    }, 1000)
}

function setTime() {
    const date = new Date();
    const hh = document.getElementById('hh')
    const mm = document.getElementById('mm')
    const ss = document.getElementById('ss')
    hh.innerText = date.getHours()
    mm.innerText = date.getMinutes()
    ss.innerText = date.getSeconds()
}