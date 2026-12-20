let deg = 0
let time = 0
let ms = 0
let internalId;
let isPlaying = false;

function toggle() {
    const doc = document.getElementById('toggle-button')
    if (isPlaying) {
        stop()
        doc.innerText = 'PLAY'
    } else {
        start()
        doc.innerText = 'STOP'
    }
    isPlaying = !isPlaying
}

function start() {
    internalId = setInterval(() => {
        if (ms > 1000) {
            time += 1;
            ms = 0;
        }
        ms += 10
        rotateBall()
        setTime(time, ms);
    }, 10);
}

function stop() {
    clearInterval(internalId);
    internalId = null
}

function reset() {
    time = 0;
    ms = 0;
    setTime(0, 0)
}

function setTime(t, ss) {
    const doc = document.getElementById('time')
    doc.innerText = `${t}.${ss / 10}`
}

function rotateBall() {
    const ball = document.getElementById('ball')
    deg += 1
    if (deg > 360) {
        deg = 0
    }
    const angle = deg  * Math.PI / 180
    ball.style.left = 60 * Math.cos(angle) + 55 + 'px';
    ball.style.top  = 60 * Math.sin(angle) + 55 + 'px';
}