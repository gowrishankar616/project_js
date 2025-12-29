// ================== VARIABLES ==================
let gameSeq = [];
let userSeq = [];

const colors = ["yellow", "red", "purple", "green"];

let started = false;
let level = 0;

const h3 = document.querySelector("h3");
const allBtns = document.querySelectorAll(".btn");

// ================== GAME START ==================
document.addEventListener("keydown", function () {
    if (!started) {
        started = true;
        levelUp();
    }
});

// ================== FLASH FUNCTIONS ==================
function gameFlash(btn) {
    btn.classList.add("flash");
    setTimeout(() => btn.classList.remove("flash"), 250);
}

function userFlash(btn) {
    btn.classList.add("userflash");
    setTimeout(() => btn.classList.remove("userflash"), 250);
}

// ================== LEVEL UP ==================
function levelUp() {
    userSeq = [];
    level++;
    h3.innerText = `Level ${level}`;

    const randIdx = Math.floor(Math.random() * colors.length);
    const randColor = colors[randIdx];
    gameSeq.push(randColor);

    playSequence();
}

// ================== PLAY FULL SEQUENCE ==================
function playSequence() {
    let delay = 0;

    for (let color of gameSeq) {
        const btn = document.querySelector(`.${color}`);
        setTimeout(() => gameFlash(btn), delay);
        delay += 600;
    }
}

// ================== CHECK ANSWER ==================
function checkAns(idx) {
    if (userSeq[idx] === gameSeq[idx]) {
        if (userSeq.length === gameSeq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        gameOver();
    }
}

// ================== BUTTON PRESS ==================
function btnPress() {
    if (!started) return;

    const btn = this;
    userFlash(btn);

    const userColor = btn.getAttribute("id");
    userSeq.push(userColor);

    checkAns(userSeq.length - 1);
}

// ================== GAME OVER ==================
function gameOver() {
    h3.innerHTML = `Game Over! Your score was <b>${level - 1}</b><br>Press any key to restart`;

    document.body.style.backgroundColor = "red";
    setTimeout(() => document.body.style.backgroundColor = "white", 300);

    reset();
}

// ================== RESET ==================
function reset() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
}

// ================== EVENT LISTENERS ==================
for (let btn of allBtns) {
    btn.addEventListener("click", btnPress);
}
