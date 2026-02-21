let focusTime = 25 * 60;
let breakTime = 5 * 60;
let time = focusTime;
let timerInterval = null;
let isRunning = false;
let isFocusMode = true;
let sessions = 0;
const progressCircle = document.getElementById("progressCircle");
const circumference = 2 * Math.PI * 90; // r=90
progressCircle.style.strokeDasharray = circumference;
const alarmSound = document.getElementById("alarmSound");
const timerDisplay = document.getElementById("timer");
const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const focusInput = document.getElementById("focusInput");
const breakInput = document.getElementById("breakInput");
const applyBtn = document.getElementById("applyBtn");
let savedSessions = localStorage.getItem("sessions");

if (savedSessions) {
    sessions = parseInt(savedSessions);
    document.getElementById("sessions").innerText =
        `Sessions Completed: ${sessions}`;
}
function updateDisplay() {
    const minutes = Math.floor(time / 60);
    const seconds = time % 60;

    timerDisplay.innerText =
        `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    let totalTime = isFocusMode ? focusTime : breakTime;
    let progress = time / totalTime;
        progressCircle.style.strokeDashoffset =
        circumference - progress * circumference;    }

function startTimer() {
    if (!isRunning) {
        isRunning = true;

        timerInterval = setInterval(() => {
            if (time > 0) {
                time--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;

                if (isFocusMode) {
                    sessions++;
                    localStorage.setItem("sessions", sessions);
                    document.getElementById("sessions").innerText =
                        `Sessions Completed: ${sessions}`;
                }

                switchMode();
            }
        }, 1000);
    }
}

function pauseTimer() {
    clearInterval(timerInterval);
    isRunning = false;
}

function resetTimer() {
    clearInterval(timerInterval);
    time = 25 * 60;
    updateDisplay();
    isRunning = false;
}
alarmSound.play();
function switchMode() {
    isFocusMode = !isFocusMode;

    if (isFocusMode) {
        time = focusTime;
        document.getElementById("mode").innerText = "Focus Mode";
        document.body.style.background = "#1e1e2f";
    } else {
        time = breakTime;
        document.getElementById("mode").innerText = "Break Mode";
        document.body.style.background = "#2e8b57";
    }

    updateDisplay();
    startTimer();
}
applyBtn.addEventListener("click", () => {
    focusTime = focusInput.value * 60;
    breakTime = breakInput.value * 60;

    if (isFocusMode) {
        time = focusTime;
    } else {
        time = breakTime;
    }

    updateDisplay();
});
const themeToggle = document.getElementById("themeToggle");

themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-mode");
});
const particlesContainer = document.querySelector(".particles");

for (let i = 0; i < 25; i++) {
    const span = document.createElement("span");
    span.style.left = Math.random() * 100 + "vw";
    span.style.animationDuration = 10 + Math.random() * 20 + "s";
    span.style.width = span.style.height = 
        5 + Math.random() * 15 + "px";
    particlesContainer.appendChild(span);
}

startBtn.addEventListener("click", startTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);

updateDisplay();