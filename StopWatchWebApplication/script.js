let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let running = false;

const minutesDisplay = document.getElementById("minutes");
const secondsDisplay = document.getElementById("seconds");
const millisecondsDisplay = document.getElementById("milliseconds");

const lapsContainer = document.getElementById("laps");

function updateTime() {

    elapsedTime = Date.now() - startTime;

    let minutes = Math.floor(elapsedTime / 60000);

    let seconds = Math.floor((elapsedTime % 60000) / 1000);

    let milliseconds = elapsedTime % 1000;

    minutesDisplay.textContent =
        String(minutes).padStart(2, "0");

    secondsDisplay.textContent =
        String(seconds).padStart(2, "0");

    millisecondsDisplay.textContent =
        String(milliseconds).padStart(3, "0");
}

document.getElementById("startBtn")
.addEventListener("click", () => {

    if(!running){

        startTime = Date.now() - elapsedTime;

        timerInterval =
            setInterval(updateTime, 10);

        running = true;
    }

});

document.getElementById("pauseBtn")
.addEventListener("click", () => {

    clearInterval(timerInterval);

    running = false;
});

document.getElementById("resetBtn")
.addEventListener("click", () => {

    clearInterval(timerInterval);

    running = false;

    elapsedTime = 0;

    minutesDisplay.textContent = "00";
    secondsDisplay.textContent = "00";
    millisecondsDisplay.textContent = "000";

    lapsContainer.innerHTML = "";
});

document.getElementById("lapBtn")
.addEventListener("click", () => {

    if(elapsedTime === 0) return;

    let lap = document.createElement("li");

    const mins = minutesDisplay.textContent;
    const secs = secondsDisplay.textContent;
    const millis = millisecondsDisplay.textContent;

    lap.textContent =
        `Lap ${lapsContainer.children.length + 1} : ${mins}:${secs}:${millis}`;

    lapsContainer.prepend(lap);
});