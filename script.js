const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreDisplay = document.getElementById('score');
const restartButton = document.getElementById('restartButton');

const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let food = {};
let dx = 0;
let dy = 0;
let score = 0;
let gameInterval;

function generateFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Gambar makanan
    ctx.fillStyle = 'red';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize, gridSize);

    // Gambar ular
    ctx.fillStyle = 'green';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize, gridSize);
    });
}

function update() {
    const head = { x: snake[0].x + dx, y: snake[0].y + dy };

    // Cek tabrakan dengan tembok
    if (head.x < 0 || head.x >= canvas.width / gridSize || head.y < 0 || head.y >= canvas.height / gridSize) {
        gameOver();
        return;
    }

    // Cek tabrakan dengan diri sendiri
    for (let i = 1; i < snake.length; i++) {
        if (head.x === snake[i].x && head.y === snake[i].y) {
            gameOver();
            return;
        }
    }

    snake.unshift(head);

    // Cek jika ular makan makanan
    if (head.x === food.x && head.y === food.y) {
        score++;
        scoreDisplay.textContent = score;
        generateFood();
    } else {
        snake.pop();
    }

    draw();
}

function handleKeyPress(event) {
    const key = event.key;
    const goingUp = dy === -1;
    const goingDown = dy === 1;
    const goingRight = dx === 1;
    const goingLeft = dx === -1;

    if (key === 'ArrowUp' && !goingDown) {
        dx = 0;
        dy = -1;
    } else if (key === 'ArrowDown' && !goingUp) {
        dx = 0;
        dy = 1;
    } else if (key === 'ArrowLeft' && !goingRight) {
        dx = -1;
        dy = 0;
    } else if (key === 'ArrowRight' && !goingLeft) {
        dx = 1;
        dy = 0;
    }
}

function gameOver() {
    clearInterval(gameInterval);
    alert(`Game Over! Skor Anda: ${score}`);
    restartButton.style.display = 'block'; // Tampilkan tombol "Mulai Lagi"
}

function startGame() {
    // Reset semua variabel
    snake = [{ x: 10, y: 10 }];
    dx = 1;
    dy = 0;
    score = 0;
    scoreDisplay.textContent = score;
    restartButton.style.display = 'none';

    generateFood();
    draw();
    if (gameInterval) clearInterval(gameInterval);
    gameInterval = setInterval(update, 100);
}

document.addEventListener('keydown', handleKeyPress);
restartButton.addEventListener('click', startGame);

// Jalankan game saat halaman pertama kali dimuat
startGame();