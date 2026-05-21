const startScreen = document.getElementById("startScreen");
const gameContainer = document.getElementById("gameContainer");
const gameArea = document.getElementById("gameArea");
const playerShip = document.getElementById("playerShip");
const scoreValue = document.getElementById("scoreValue");
const lifeFill = document.getElementById("lifeFill");
const gameOverScreen = document.getElementById("gameOverScreen");
const finalScore = document.getElementById("finalScore");
const startButton = document.getElementById("startButton");
const restartButton = document.getElementById("restartButton");
let score = 0;
let lives = 3;
let playerX = window.innerWidth / 2;
let bullets = [];
let enemies = [];
let gameRunning = false;
startButton.addEventListener("click", startGame);
function startGame() {
  startScreen.classList.add("hidden");
  gameContainer.style.display = "flex";
  score = 0;
  lives = 3;
  scoreValue.textContent = score;
  updateLifeBar();
  gameRunning = true;
  createEnemyInterval();
  gameLoop();
}
restartButton.addEventListener("click", restartGame);
function restartGame() {
  location.reload();
}
document.addEventListener("keydown", function(event) {
  if (!gameRunning) {
    return;
  }
  if (event.key === "ArrowLeft" || event.key === "a") {
    movePlayer(-20);
  }
  if (event.key === "ArrowRight" || event.key === "d") {
    movePlayer(20);
  }
  if (event.key === " ") {
    shootBullet();
  }
});
function updateLifeBar() {
  if (lives === 3) {
    lifeFill.style.width = "100%";
    lifeFill.style.background =
      "linear-gradient(to right, #00ff66, #00cc44)";
  }
  else if (lives === 2) {
    lifeFill.style.width = "65%";
    lifeFill.style.background =
      "linear-gradient(to right, #d9ff00, #b7cc00)";
  }
  else if (lives === 1) {
    lifeFill.style.width = "30%";
    lifeFill.style.background =
      "linear-gradient(to right, #ff4444, #cc0000)";
  }
  else {
    lifeFill.style.width = "0%";
  }
}
function movePlayer(distance) {
  playerX += distance;
  if (playerX < 0) {
    playerX = 0;
  }
  if (playerX > window.innerWidth - 80) {
    playerX = window.innerWidth - 80;
  }
  playerShip.style.left = playerX + "px";
}
function shootBullet() {
  const bullet = document.createElement("div");
  bullet.classList.add("bullet");
  let playerLeftPosition = playerShip.offsetLeft;
  let bulletPosition = playerLeftPosition + (playerShip.offsetWidth / 2) - 3;
  bullet.style.left = bulletPosition + "px";
  bullet.style.bottom = "80px";
  gameArea.appendChild(bullet);
  bullets.push(bullet);
}
function createEnemyInterval() {
  setInterval(function() {
    if (!gameRunning) {
      return;
    }
    createEnemy();}, 1200);
}
function createEnemy() {
  const enemy = document.createElement("div");
  enemy.classList.add("enemy");
  enemy.style.left = Math.random() * (window.innerWidth - 60) + "px";
  enemy.style.top = "0px";
  gameArea.appendChild(enemy);
  enemies.push(enemy);
}
function gameLoop() {
  if (!gameRunning) {
    return;
  }
  moveBullets();
  moveEnemies();
  detectCollisions();
  requestAnimationFrame(gameLoop);
}
function moveBullets() {
  bullets.forEach(function(bullet, bulletIndex) {
    let bulletBottom = parseInt(bullet.style.bottom);
    bullet.style.bottom = bulletBottom + 10 + "px";
    if (bulletBottom > window.innerHeight) {
      bullet.remove();
      bullets.splice(bulletIndex, 1);
    }
  });
}
function moveEnemies() {
  enemies.forEach(function(enemy, enemyIndex) {
    let enemyTop = parseInt(enemy.style.top);
    enemy.style.top = enemyTop + 2 + "px";
    if (enemyTop > window.innerHeight) {
      enemy.remove();
      enemies.splice(enemyIndex, 1);
      lives--;
      updateLifeBar();
      if (lives <= 0) {
        endGame();
      }
    }
  });

}
function detectCollisions() {
  bullets.forEach(function(bullet, bulletIndex) {
    enemies.forEach(function(enemy, enemyIndex) {
      let bulletRect = bullet.getBoundingClientRect();
      let enemyRect = enemy.getBoundingClientRect();
      if (
        bulletRect.left < enemyRect.right &&
        bulletRect.right > enemyRect.left &&
        bulletRect.top < enemyRect.bottom &&
        bulletRect.bottom > enemyRect.top
      ){
        bullet.remove();
        enemy.remove();
        bullets.splice(bulletIndex, 1);
        enemies.splice(enemyIndex, 1);
        score += 10;
        scoreValue.textContent = score;
      }
    });
  });}
function endGame() {
  gameRunning = false;
  gameContainer.style.display = "none";
  gameOverScreen.classList.remove("hidden");
  finalScore.textContent = score;
}