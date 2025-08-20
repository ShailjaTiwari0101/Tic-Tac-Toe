// script.js

// Elements
const startScreen = document.getElementById("startScreen");
const startBtn = document.getElementById("startBtn");
const nameXInput = document.getElementById("nameX");
const nameOInput = document.getElementById("nameO");

const boardWrap = document.getElementById("boardWrap");
const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("playerTurn");

const scoreXElem = document.getElementById("scoreX");
const scoreOElem = document.getElementById("scoreO");
const scoreDElem = document.getElementById("scoreD");

const resetGameBtn = document.getElementById("resetGame");
const resetScoresBtn = document.getElementById("resetScores");

const labelX = document.getElementById("labelX");
const labelO = document.getElementById("labelO");

// Game variables
let board = Array(9).fill("");
let currentPlayer = "X";
let gameActive = true;

let scoreX = 0;
let scoreO = 0;
let scoreD = 0;

let playerX = "Player X";
let playerO = "Player O";

// Winning combinations
const winCombos = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8], // rows
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8], // cols
  [0, 4, 8],
  [2, 4, 6], // diagonals
];

// ===== Utility Functions =====

// Update "Turn" text
function updateTurn() {
  statusText.textContent =
    (currentPlayer === "X" ? playerX : playerO) + "'s Turn";
}

// Update score
function updateScore(player) {
  if (player === "X") {
    scoreX++;
    scoreXElem.textContent = scoreX;
    statusText.textContent = `${playerX} Wins!`;
  } else if (player === "O") {
    scoreO++;
    scoreOElem.textContent = scoreO;
    statusText.textContent = `${playerO} Wins!`;
  } else {
    scoreD++;
    scoreDElem.textContent = scoreD;
    statusText.textContent = "It's a Draw!";
  }
}

// End the game (disable all cells)
function endGame() {
  gameActive = false;
  cells.forEach((c) => (c.disabled = true));
}

// Check winner
function checkWinner() {
  for (let combo of winCombos) {
    const [a, b, c] = combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return combo;
    }
  }
  return null;
}

// Highlight winning cells
function highlightWinner(combo) {
  combo.forEach((i) => {
    cells[i].classList.add("win");
  });
  boardWrap.classList.add("celebrate");
}

// Reset board only
function resetBoard() {
  board.fill("");
  gameActive = true;
  currentPlayer = "X";
  updateTurn();

  cells.forEach((cell) => {
    cell.textContent = "";
    cell.disabled = false;
    cell.classList.remove("x", "o", "win");
  });
  boardWrap.classList.remove("celebrate");
}

// ===== Event Listeners =====

// Start button
startBtn.addEventListener("click", () => {
  playerX = nameXInput.value.trim() || "Player X";
  playerO = nameOInput.value.trim() || "Player O";

  labelX.textContent = `${playerX} Wins`;
  labelO.textContent = `${playerO} Wins`;

  startScreen.style.display = "none";

  document.querySelector(".game-wrapper").style.display = "block";
  document.querySelector(".status").style.display = "inline-block";

  resetBoard();
});

// Handle cell click
cells.forEach((cell) =>
  cell.addEventListener("click", (e) => {
    const cellElem = e.target;
    const index = cellElem.dataset.index;

    if (!gameActive || board[index] !== "") return;

    // Mark cell
    board[index] = currentPlayer;
    cellElem.textContent = currentPlayer;
    cellElem.classList.add(currentPlayer.toLowerCase());

    // Check win
    const winnerCombo = checkWinner();
    if (winnerCombo) {
      highlightWinner(winnerCombo);
      updateScore(currentPlayer);
      endGame();
      return;
    }

    // Check draw
    if (board.every((c) => c !== "")) {
      updateScore("D");
      endGame();
      return;
    }

    // Switch player
    currentPlayer = currentPlayer === "X" ? "O" : "X";
    updateTurn();
  })
);

// Reset Game (board only)
resetGameBtn.addEventListener("click", resetBoard);

// Reset Scores
resetScoresBtn.addEventListener("click", () => {
  scoreX = 0;
  scoreO = 0;
  scoreD = 0;
  scoreXElem.textContent = 0;
  scoreOElem.textContent = 0;
  scoreDElem.textContent = 0;
  resetBoard();
});
