const minutesDisplay = document.getElementById('minutes');
const secondsDisplay = document.getElementById('seconds');
const startBtn = document.getElementById('start-btn');
const resetBtn = document.getElementById('reset-btn');
const modeBtns = document.querySelectorAll('.mode-btn');
const progress = document.querySelector('.progress');
const bell = document.getElementById('bell');
const modal = document.getElementById('modal');
const customBtn = document.getElementById('custom-btn');
const customInput = document.getElementById('custom-min');
const applyBtn = document.getElementById('apply');
const cancelBtn = document.getElementById('cancel');

let timeLeft = 25 * 60;
let totalTime = timeLeft;
let timer = null;
let isRunning = false;
let currentMode = 'pomodoro';

const defaultTimes = { pomodoro: 25*60, short: 5*60, long: 15*60 };

function updateTimer() {
    const m = String(Math.floor(timeLeft / 60)).padStart(2, '0');
    const s = String(timeLeft % 60).padStart(2, '0');
    minutesDisplay.textContent = m;
    secondsDisplay.textContent = s;

    const offset = 660 - (660 * (totalTime - timeLeft) / totalTime);
    progress.style.strokeDashoffset = offset;
}

function start() {
    if (isRunning) return;
    isRunning = true;
    startBtn.textContent = 'PAUSE';

    timer = setInterval(() => {
        timeLeft--;
        updateTimer();
        if (timeLeft <= 0) {
            clearInterval(timer);
            isRunning = false;
            startBtn.textContent = 'START';
            bell.play();
            nextSession();
        }
    }, 1000);
}

function pause() {
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = 'START';
}

function reset() {
    clearInterval(timer);
    isRunning = false;
    startBtn.textContent = 'START';
    setMode(currentMode);
}

function setMode(mode) {
    currentMode = mode;
    timeLeft = (mode === 'custom') ? (parseInt(customInput.value) || 25) * 60 : defaultTimes[mode];
    totalTime = timeLeft;
    updateTimer();

    modeBtns.forEach(b => b.classList.remove('active'));
    document.querySelector(`[data-mode="${mode}"]`)?.classList.add('active');
    if (mode === 'custom') customBtn.classList.add('active');
}

function nextSession() {
    if (currentMode === 'pomodoro') setMode('short');
    else setMode('pomodoro');
}

// Events
startBtn.onclick = () => isRunning ? pause() : start();
resetBtn.onclick = reset;

modeBtns.forEach(btn => {
    if (btn.id !== 'custom-btn') {
        btn.onclick = () => { if (isRunning) pause(); setMode(btn.dataset.mode); };
    }
});

customBtn.onclick = () => { modal.classList.add('active'); customInput.focus(); };
applyBtn.onclick = () => { setMode('custom'); modal.classList.remove('active'); };
cancelBtn.onclick = () => modal.classList.remove('active');
modal.onclick = (e) => { if (e.target === modal) modal.classList.remove('active'); };

setMode('pomodoro');