
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreText = document.getElementById("score");
const startButton = document.getElementById("start");

let airplane;
let obstacles;
let score;
let playing;
let frame;

function resetGame() {
    airplane = {
        x: 220,
        y: 520,
        width: 40,
        height: 50,
        speed: 5
    };

    obstacles = [];
    score = 0;
    frame = 0;
    playing = true;

    startButton.textContent = "Reiniciar";
    requestAnimationFrame(gameLoop);
}

const keys = {};

document.addEventListener("keydown", (e) => {
    keys[e.key] = true;
});

document.addEventListener("keyup", (e) => {
    keys[e.key] = false;
});

function drawAirplane() {
    ctx.fillStyle = "#f5d76e";

    ctx.beginPath();
    ctx.moveTo(airplane.x + 20, airplane.y);
    ctx.lineTo(airplane.x, airplane.y + 45);
    ctx.lineTo(airplane.x + 40, airplane.y + 45);
    ctx.closePath();
    ctx.fill();

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(airplane.x + 16, airplane.y + 20, 8, 15);
}

function createObstacle() {
    obstacles.push({
        x: Math.random() * 400,
        y: -40,
        width: 50,
        height: 35,
        speed: 3
    });
}

function drawObstacles() {
    ctx.fillStyle = "#426b45";

    obstacles.forEach(obstacle => {
        ctx.fillRect(
            obstacle.x,
            obstacle.y,
            obstacle.width,
            obstacle.height
        );

        obstacle.y += obstacle.speed;
    });
}

function checkCollision(a, b) {
    return (
        a.x < b.x + b.width &&
        a.x + a.width > b.x &&
        a.y < b.y + b.height &&
        a.y + a.height > b.y
    );
}

function gameLoop() {
    if (!playing) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (keys["ArrowLeft"] && airplane.x > 0) {
        airplane.x -= airplane.speed;
    }

    if (keys["ArrowRight"] &&
        airplane.x + airplane.width < canvas.width) {
        airplane.x += airplane.speed;
    }

    frame++;

    if (frame % 70 === 0) {
        createObstacle();
    }

    drawAirplane();
    drawObstacles();

    for (let obstacle of obstacles) {
        if (checkCollision(airplane, obstacle)) {
            playing = false;
            alert("Fim de jogo! Pontuação: " + score);
            startButton.textContent = "Jogar novamente";
            return;
        }
    }

    obstacles = obstacles.filter(o => o.y < canvas.height);

    score++;
    scoreText.textContent = "Pontuação: " + score;

    requestAnimationFrame(gameLoop);
}

startButton.addEventListener("click", resetGame);

ctx.fillStyle = "white";
ctx.font = "22px Arial";
ctx.fillText("Clique em Começar!", 135, 300);
