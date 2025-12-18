let startTime = 0;
let elapsedTime = 0;
let timerInterval = null;
let isRunning = false;
let lapCount = 0;
let previousLapTime = 0;
let fastestLapTime = null;

const display = document.getElementById('display');
const startBtn = document.getElementById('startBtn');
const pauseBtn = document.getElementById('pauseBtn');
const resetBtn = document.getElementById('resetBtn');
const lapBtn = document.getElementById('lapBtn');
const lapList = document.getElementById('lapList');
const fastestLapDisplay = document.getElementById('fastestLapDisplay');

function formatTime(ms) {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const milliseconds = Math.floor((ms % 1000) / 10);
    
    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}:${String(milliseconds).padStart(2, '0')}`;
}

function updateDisplay() {
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    display.textContent = formatTime(elapsedTime);
}

function start() {
    if (!isRunning) {
        startTime = Date.now() - elapsedTime;
        timerInterval = setInterval(updateDisplay, 10);
        isRunning = true;
        
        startBtn.disabled = true;
        pauseBtn.disabled = false;
        lapBtn.disabled = false;
        
        if (lapCount === 0) {
            previousLapTime = 0;
        }
    }
}

function pause() {
    if (isRunning) {
        clearInterval(timerInterval);
        isRunning = false;
        
        startBtn.disabled = false;
        pauseBtn.disabled = true;
        lapBtn.disabled = true;
    }
}

function reset() {
    pause();
    elapsedTime = 0;
    display.textContent = formatTime(0);
    lapCount = 0;
    previousLapTime = 0;
    fastestLapTime = null;
    lapList.innerHTML = '';
    fastestLapDisplay.textContent = '--:--:--';
}

function recordLap() {
    if (isRunning) {
        lapCount++;
        const currentLapTime = elapsedTime - previousLapTime;
        previousLapTime = elapsedTime;
        
        if (fastestLapTime === null || currentLapTime < fastestLapTime) {
            fastestLapTime = currentLapTime;
            fastestLapDisplay.textContent = formatTime(fastestLapTime);
        }
        
        const lapItem = document.createElement('div');
        lapItem.className = 'lap-item';
        
        const lapNumber = document.createElement('span');
        lapNumber.className = 'lap-number';
        lapNumber.textContent = `Lap ${lapCount}`;
        
        const lapTimeDisplay = document.createElement('span');
        lapTimeDisplay.className = 'lap-time';
        lapTimeDisplay.textContent = formatTime(currentLapTime);
        
        lapItem.appendChild(lapNumber);
        lapItem.appendChild(lapTimeDisplay);
        
        lapList.insertBefore(lapItem, lapList.firstChild);
        
        lapList.scrollTop = 0;
    }
}

startBtn.addEventListener('click', start);
pauseBtn.addEventListener('click', pause);
resetBtn.addEventListener('click', reset);
lapBtn.addEventListener('click', recordLap);

document.addEventListener('keydown', (e) => {
    if (e.code === 'Space' && !e.repeat) {
        e.preventDefault();
        if (isRunning) {
            pause();
        } else {
            start();
        }
    }
    if (e.code === 'KeyR' && !e.repeat) {
        e.preventDefault();
        reset();
    }
    if (e.code === 'KeyL' && !e.repeat && isRunning) {
        e.preventDefault();
        recordLap();
    }
});
