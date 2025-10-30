const car = document.getElementById("car");
const startStopBtn = document.getElementById("startStopBtn");
const redLight = document.getElementById("red");
const greenLight = document.getElementById("green");

let isRunning = false;
const GREEN_COLOR = "#388e3c";
const RED_COLOR = "#d32f2f";
const OFF_COLOR = "#555";

function startCar() {
    car.classList.remove("paused");
    startStopBtn.textContent = "Stop";
    greenLight.style.background = GREEN_COLOR;
    redLight.style.background = OFF_COLOR;
    console.log("Car Started: Go!");
}

function stopCar() {
    car.classList.add("paused");
    startStopBtn.textContent = "Start";
    greenLight.style.background = OFF_COLOR;
    redLight.style.background = RED_COLOR;
    console.log("Car Stopped: Red Light!");
}

function stopGame() {
    car.classList.add("paused");
    isRunning = false;
    startStopBtn.textContent = "Start";
    redLight.style.background = OFF_COLOR;
    greenLight.style.background = OFF_COLOR;
    console.log("Game Paused.");
}

startStopBtn.addEventListener("click", function () {
    if (!isRunning) {
        isRunning = true;
        startCar();
        setTimeout(() => {
            if (isRunning) {
                stopCar();
            }
        }, 5000);

    } else {
        stopGame();
    }
});
car.classList.add("paused");
redLight.style.background = OFF_COLOR;
greenLight.style.background = OFF_COLOR;