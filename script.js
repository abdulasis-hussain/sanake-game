
const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

const scoreDisplay = document.getElementById("score");
const message = document.getElementById("message");

const box = 20;

let snake = [{ x: 200, y: 200 }];
let food = {};
let direction = "RIGHT";
let score = 0;
let game;
let running = false;

function createFood() {
    food = {
        x: Math.floor(Math.random() * 20) * box,
        y: Math.floor(Math.random() * 20) * box
    };

    if (snake.some(part => part.x === food.x && part.y === food.y)) {
        createFood();
    }
}

function drawGame() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Draw food
    ctx.fillStyle = "red";
    ctx.beginPath();
    ctx.arc(food.x + 10, food.y + 10, 8, 0, Math.PI * 2);
    ctx.fill();

    // Draw snake
    snake.forEach((part, index) => {
        ctx.fillStyle = index === 0 ? "#00ff88" : "#00cc70";
        ctx.fillRect(part.x, part.y, box - 2, box - 2);
    });

    let head = { ...snake[0] };

    if (direction === "LEFT") head.x -= box;
    if (direction === "RIGHT") head.x += box;
    if (direction === "UP") head.y -= box;
    if (direction === "DOWN") head.y += box;

    // Check food
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        createFood();
    } else {
        snake.pop();
    }

    // Check collision
    if (
        head.x < 0 ||
        head.y < 0 ||
        head.x >= canvas.width ||
        head.y >= canvas.height ||
        snake.some(part => part.x === head.x && part.y === head.y)
    ) {
        clearInterval(game);
        running = false;
        message.textContent = "Game Over! Your score: " + score;
        return;
    }

    snake.unshift(head);
}

function startGame() {
    if (running) return;

    running = true;
    message.textContent = "Game Running!";
    game = setInterval(drawGame, 200);
}

function restartGame() {
    clearInterval(game);

    snake = [{ x: 200, y: 200 }];
    direction = "RIGHT";
    score = 0;

    scoreDisplay.textContent = score;
    message.textContent = "Game Running!";

    createFood();

    running = true;
    game = setInterval(drawGame, 120);
}

document.addEventListener("keydown", function(event) {
    if (event.key === "ArrowLeft" && direction !== "RIGHT") {
        direction = "LEFT";
    }

    if (event.key === "ArrowRight" && direction !== "LEFT") {
        direction = "RIGHT";
    }

    if (event.key === "ArrowUp" && direction !== "DOWN") {
        direction = "UP";
    }

    if (event.key === "ArrowDown" && direction !== "UP") {
        direction = "DOWN";
    }
});

document.getElementById("startBtn").addEventListener("click", startGame);
document.getElementById("restartBtn").addEventListener("click", restartGame);

createFood();
