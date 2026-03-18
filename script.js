function updateTime() {
    const now = new Date();
    const options = {
        timeZone: 'Asia/Taipei',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
    };
    const formatter = new Intl.DateTimeFormat('en-GB', options);
    const timeParts = formatter.formatToParts(now);

    let hours, minutes, seconds;
    for (const part of timeParts) {
        if (part.type === 'hour') hours = part.value;
        if (part.type === 'minute') minutes = part.value;
        if (part.type === 'second') seconds = part.value;
    }

    const formattedTime = `${hours}:${minutes}:${seconds}`;
    document.getElementById('clock').textContent = formattedTime;
}

let fontSize = 240;

function changeFontSize(delta) {
    fontSize += delta;
    if (fontSize < 10) fontSize = 10;
    document.getElementById('clock').style.fontSize = `${fontSize}px`;
}

document.addEventListener('keydown', (event) => {
    if (event.key === '+' || event.key === '=') {
        changeFontSize(10);
    } else if (event.key === '-') {
        changeFontSize(-10);
    } else if (event.key === 'f' || event.key === 'F') {
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
        } else {
            if (document.exitFullscreen) {
                document.exitFullscreen();
            }
        }
    }
});

setInterval(updateTime, 1000);
updateTime();
