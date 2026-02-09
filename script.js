const target = document.querySelector("#target");
const arrow = document.querySelector("#arrow");
const scoreDisplay = document.querySelector("#score");
const timeDisplay = document.querySelector("#time");
const restartBtn = document.querySelector("#restartBtn");

let score = 0;
let timeLeft = 30;
let gameOver = false;
let targetSpeed = 2;
let timerId;
let moveInterval;

const moveTarget = () => {
  let x = Math.random() * 450;
  let y = Math.random() * 250;
  target.style.left = `${x}px`;
  target.style.top = `${y}px`;
};

const startTargetMovement = () => {
  moveInterval = setInterval(moveTarget, 1000 / targetSpeed);
};

const shootArrow = () => {
  if (gameOver) return;

  arrow.style.display = "block";
  arrow.style.bottom = "0px";

  let arrowInterval = setInterval(() => {
    let currentBottom = parseInt(arrow.style.bottom);
    arrow.style.bottom = currentBottom + 10 + "px";

    if (checkCollision()) {
      updateScore();
      clearInterval(arrowInterval);
      arrow.style.display = "none";
    }

    if (currentBottom > 300) {
      clearInterval(arrowInterval);
      arrow.style.display = "none";
    }
  }, 20);
};

const checkCollision = () => {
  const arrowRect = arrow.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();

  return !(
    arrowRect.top > targetRect.bottom ||
    arrowRect.bottom < targetRect.top ||
    arrowRect.right < targetRect.left ||
    arrowRect.left > targetRect.right
  );
};

const updateScore = () => {
  score++;
  scoreDisplay.textContent = score;
  increaseDifficulty();
};

const increaseDifficulty = () => {
  targetSpeed += 0.5;
  clearInterval(moveInterval);
  startTargetMovement();
};

const startTimer = () => {
  timerId = setInterval(() => {
    timeLeft--;
    timeDisplay.textContent = timeLeft;

    if (timeLeft === 0) endGame();
  }, 1000);
};

const endGame = () => {
  gameOver = true;
  clearInterval(timerId);
  clearInterval(moveInterval);
  alert(`Game Over! Final Score: ${score}`);
};

const resetGame = () => {
  score = 0;
  timeLeft = 30;
  targetSpeed = 2;
  gameOver = false;

  scoreDisplay.textContent = score;
  timeDisplay.textContent = timeLeft;

  clearInterval(timerId);
  clearInterval(moveInterval);

  startTimer();
  startTargetMovement();
};

document.addEventListener("click", shootArrow);
restartBtn.addEventListener("click", resetGame);

resetGame();
