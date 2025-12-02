// Ensure you have a 'bell.wav' file in a 'sounds' folder, 
// or comment this line out to prevent errors.
const bells = new Audio("./sounds/bell.wav");
const startBtn = document.querySelector(".btn-start");
const pauseBtn = document.querySelector(".btn-pause");
const resetBtn = document.querySelector(".btn-reset");
const session = document.querySelector(".minutes");
const secondDiv = document.querySelector(".seconds");
const leftSide = document.querySelector(".left-side.circle-mask");
const rightSide = document.querySelector(".right-side.circle-mask");

let myInterval;
let state = true; // true = stopped/paused, false = running
let isPaused = false;
let totalSeconds = 25 * 60; // Default 25 minutes
let initialTotalSeconds = 25 * 60;

// Initial rotation
leftSide.style.transform = "rotate(0deg)";
rightSide.style.transform = "rotate(0deg)";

const updateDisplay = () => {
  let minutesLeft = Math.floor(totalSeconds / 60);
  let secondsLeft = totalSeconds % 60;

  if (secondsLeft < 10) {
    secondDiv.textContent = "0" + secondsLeft;
  } else {
    secondDiv.textContent = secondsLeft;
  }
  session.textContent = `${minutesLeft}`;

  // Update rotation
  const progress = (initialTotalSeconds - totalSeconds) / initialTotalSeconds;
  const degrees = progress * 360;

  if (degrees <= 180) {
    rightSide.style.transform = `rotate(${degrees}deg)`;
    leftSide.style.transform = "rotate(0deg)";
  } else {
    rightSide.style.transform = "rotate(180deg)";
    leftSide.style.transform = `rotate(${degrees - 180}deg)`;
  }
};

const appTimer = () => {
  if (state) {
    state = false;
    isPaused = false;
    startBtn.disabled = true;
    startBtn.style.opacity = "0.5";
    startBtn.textContent = "Running...";

    myInterval = setInterval(() => {
      totalSeconds--;
      updateDisplay();

      if (totalSeconds <= 0) {
        try {
          bells.play().catch(e => console.log("Audio play failed (likely missing file):", e));
        } catch (error) {
          console.log("Audio error:", error);
        }
        clearInterval(myInterval);
        resetTimer();
      }
    }, 1000);
  } else {
    alert("Session is already running.");
  }
};

const pauseTimer = () => {
  if (!state) {
    clearInterval(myInterval);
    state = true;
    isPaused = true;
    startBtn.disabled = false;
    startBtn.style.opacity = "1";
    startBtn.textContent = "Resume";
  }
};

const resetTimer = () => {
  clearInterval(myInterval);
  state = true;
  isPaused = false;
  totalSeconds = 25 * 60;
  startBtn.disabled = false;
  startBtn.style.opacity = "1";
  startBtn.textContent = "Start";
  updateDisplay();
};

startBtn.addEventListener("click", appTimer);
pauseBtn.addEventListener("click", pauseTimer);
resetBtn.addEventListener("click", resetTimer);