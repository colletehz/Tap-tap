let score = 0;
let highScore = localStorage.getItem("highScore") || 0;
let time = 30;
let gameRunning = false;
let numChars = 3;       // jumlah karakter bersamaan
let moveSpeed = 600;    // interval gerak karakter
const charImages = ["char1.png","char2.png"]; // default & “makan”

const gameArea = document.getElementById("gameArea");
const startBtn = document.getElementById("startBtn");
const menu = document.getElementById("menu");
const scoreText = document.getElementById("score");
const timerText = document.getElementById("timer");
const highScoreText = document.getElementById("highScoreText");

const clickSound = new Audio("click.mp3");

let countdown;
let characters = [];
let moveInterval;

function createChars(){
    // hapus karakter lama
    characters.forEach(c => gameArea.removeChild(c));
    characters = [];

    for(let i=0;i<numChars;i++){
        const char = document.createElement("img");
        char.src = charImages[0];
        char.classList.add("character");
        gameArea.appendChild(char);

        char.onclick = function(){
            if(gameRunning){
                score++;
                scoreText.innerText = "Score: " + score;

                clickSound.currentTime = 0;
                clickSound.play();

                // animasi “makan”
                char.src = charImages[1];
                setTimeout(()=>{char.src = charImages[0]}, 200);

                moveChar(char);
            }
        }

        characters.push(char);
        moveChar(char);
    }

    // start gerak karakter
    clearInterval(moveInterval);
    moveInterval = setInterval(()=>{
        characters.forEach(c=>moveChar(c));
    }, moveSpeed);
}

function moveChar(char){
    const padding = 10; // jarak dari pinggir
    const x = Math.random() * (gameArea.clientWidth - 70 - padding*2) + padding;
    const y = Math.random() * (gameArea.clientHeight - 70 - padding*2) + padding;
    char.style.left = x + "px";
    char.style.top = y + "px";
}

function startGame(){
    score = 0;
    time = 30;
    moveSpeed = 600;
    scoreText.innerText = "Score: 0";
    timerText.innerText = "Time: 30";
    gameRunning = true;

    menu.style.display = "none";
    gameArea.style.display = "block";

    createChars();

    countdown = setInterval(()=>{
        time--;
        timerText.innerText = "Time: " + time;

        // makin cepat tiap 5 detik
        if(time % 5 === 0 && moveSpeed > 200){
            moveSpeed -= 50;
            clearInterval(moveInterval);
            moveInterval = setInterval(()=>{
                characters.forEach(c=>moveChar(c));
            }, moveSpeed);
        }

        if(time <= 0){
            endGame();
        }
    },1000);
}

function endGame(){
    clearInterval(countdown);
    clearInterval(moveInterval);
    gameRunning = false;

    if(score > highScore){
        highScore = score;
        localStorage.setItem("highScore", highScore);
    }

    alert("Game Over! Score: " + score + "\nHigh Score: " + highScore);

    highScoreText.innerText = "High Score: " + highScore;

    menu.style.display = "block";
    gameArea.style.display = "none";

    characters.forEach(c=>gameArea.removeChild(c));
    characters = [];
}

startBtn.onclick = startGame;
highScoreText.innerText = "High Score: " + highScore;