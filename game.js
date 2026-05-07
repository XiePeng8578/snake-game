const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');
const scoreEl = document.getElementById('score');
const bestScoreEl = document.getElementById('bestScore');

const gridSize = 20;
const tileCount = canvas.width / gridSize;
let snake = [{ x: 8, y: 8 }];
let velocity = { x: 1, y: 0 };
let apple = { x: 12, y: 10 };
let score = 0;
let bestScore = Number(localStorage.getItem('snakeBestScore') || 0);
let gameInterval = null;
let gameOver = false;

bestScoreEl.textContent = bestScore;

function resetGame() {
  snake = [{ x: 8, y: 8 }];
  velocity = { x: 1, y: 0 };
  apple = randomApplePosition();
  score = 0;
  gameOver = false;
  scoreEl.textContent = score;
  startGameLoop();
}

function randomApplePosition() {
  let position;
  do {
    position = {
      x: Math.floor(Math.random() * tileCount),
      y: Math.floor(Math.random() * tileCount),
    };
  } while (snake.some(segment => segment.x === position.x && segment.y === position.y));
  return position;
}

function draw() {
  ctx.fillStyle = '#050505';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = '#ff3b3b';
  ctx.fillRect(apple.x * gridSize, apple.y * gridSize, gridSize, gridSize);

  ctx.fillStyle = '#4caf50';
  snake.forEach((segment, index) => {
    ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    if (index === 0) {
      ctx.fillStyle = '#a5ff8d';
      ctx.fillRect(segment.x * gridSize + 4, segment.y * gridSize + 4, gridSize - 8, gridSize - 8);
      ctx.fillStyle = '#4caf50';
    }
  });
}

function update() {
  if (gameOver) return;

  const head = { x: snake[0].x + velocity.x, y: snake[0].y + velocity.y };

  if (head.x < 0 || head.x >= tileCount || head.y < 0 || head.y >= tileCount || snake.some(segment => segment.x === head.x && segment.y === head.y)) {
    endGame();
    return;
  }

  snake.unshift(head);

  if (head.x === apple.x && head.y === apple.y) {
    score += 1;
    scoreEl.textContent = score;
    apple = randomApplePosition();
    if (score > bestScore) {
      bestScore = score;
      bestScoreEl.textContent = bestScore;
      localStorage.setItem('snakeBestScore', bestScore);
    }
  } else {
    snake.pop();
  }

  draw();
}

function endGame() {
  gameOver = true;
  clearInterval(gameInterval);
  ctx.fillStyle = 'rgba(0,0,0,0.65)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#fff';
  ctx.font = '24px Arial';
  ctx.textAlign = 'center';
  ctx.fillText('游戏结束', canvas.width / 2, canvas.height / 2 - 10);
  ctx.font = '16px Arial';
  ctx.fillText('按 R 重新开始', canvas.width / 2, canvas.height / 2 + 24);
}

function startGameLoop() {
  clearInterval(gameInterval);
  gameInterval = setInterval(update, 120);
}

window.addEventListener('keydown', (event) => {
  if (event.key === 'ArrowUp' && velocity.y === 0) {
    velocity = { x: 0, y: -1 };
  } else if (event.key === 'ArrowDown' && velocity.y === 0) {
    velocity = { x: 0, y: 1 };
  } else if (event.key === 'ArrowLeft' && velocity.x === 0) {
    velocity = { x: -1, y: 0 };
  } else if (event.key === 'ArrowRight' && velocity.x === 0) {
    velocity = { x: 1, y: 0 };
  } else if (event.key.toLowerCase() === 'r') {
    resetGame();
  }
});

resetGame();
