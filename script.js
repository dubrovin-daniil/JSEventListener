// 1
const nameInput = document.getElementById("name");

nameInput.addEventListener("keydown", (event) => {
    if(event.key >= "0" && event.key <= "9") {
        event.preventDefault();
    }
});

// 2
const openBtn = document.getElementById("open");
const closeBtn = document.getElementById("close");
const modalWindow = document.getElementById("modalWindow");

openBtn.addEventListener("click", (event) => {
    modalWindow.style.display = "flex";
});

closeBtn.addEventListener("click", (event) => {
    modalWindow.style.display = "none";
});

// 3
const field = document.getElementById("footballArea");
const ball = document.getElementById("ball");

field.addEventListener("click", (event) => {
    ball.style.left = event.clientX + "px";
    ball.style.top = event.clientY + "px:";
});

// 4
const red = document.getElementById("red");
const yellow = document.getElementById("yellow");
const green = document.getElementById("green");
const btn = document.getElementById("nextBtn");

const lights = ["red", "yellow", "green"];
let currentLight = 0;

btn.addEventListener("click", (event) => {
    currentLight++;

    if (currentLight >= lights.length) {
        currentLight = 0;
    }

    red.style.backgroundColor = "grey";
    yellow.style.backgroundColor = "grey";
    green.style.backgroundColor = "grey";

    if (lights[currentLight] === "red") {
        red.style.backgroundColor = "red";
    }
    else if (lights[currentLight] === "yellow") {
        yellow.style.backgroundColor = "yellow";
    }
    else if (lights[currentLight] === "green") {
        green.style.backgroundColor = "green";
    }
});

// 5
const bookList = document.getElementById("bookList");
let currentBook = null;

bookList.addEventListener("click", (event) => {
    const targetBook = event.target.closest("li")

    if(event.target !== bookList) {
        if (currentBook) {
            currentBook.style.backgroundColor = "";
        }

        targetBook.style.backgroundColor = "orange";
        currentBook = targetBook;
    }
});

// 6
const buttons = document.querySelectorAll(".tooltip-btn");
const tooltip = document.getElementById("tooltip");

for (let button of buttons) {

    button.addEventListener("mouseenter", (event) => {
        tooltip.textContent = "Tooltip";
        tooltip.style.display = "block";

        const buttonRect = button.getBoundingClientRect();
        const tooltipRect = tooltip.getBoundingClientRect();

        let left = buttonRect.left + (buttonRect.width - tooltipRect.width) / 2;
        let top = buttonRect.top - tooltipRect.height;

        if (top < 0) {
            top = buttonRect.bottom;
            tooltip.className = "tooltip-box position-bottom";
        } 
        else {
            tooltip.className = "tooltip-box position-top";
        }

        tooltip.style.left = left + "px";
        tooltip.style.top = top + "px";
    });

    button.addEventListener("mouseout", (event) => {
        tooltip.style.display = "none";
    });
}