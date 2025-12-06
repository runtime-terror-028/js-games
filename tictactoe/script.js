
import {
  changeCellState,
  changePlayer,
  checkWin,
  findWinnerName,
  makeMove,
  selectRandomPlayer,
  createWindowPlayerSelector,
  createWindowGameOver,
  createWindowBoard
} from "/tictactoe/util.js";

console.debug("script.js loaded");

const playerNames = {
  x: "Player 1",
  o: "Player 2",
};

let currentPlayer = selectRandomPlayer();
let board = Array(3).fill().map(() => Array(3).fill(null));
let isGameOver = false;

document.addEventListener("DOMContentLoaded", () => {
  const WINDOW_MAIN = document.getElementById("main");
  init(WINDOW_MAIN);
});

function init(WINDOW_MAIN) {
  resetGame();
  renderPlayerSelection(WINDOW_MAIN);
}

function renderPlayerSelection(WINDOW_MAIN) {
  createWindowPlayerSelector(WINDOW_MAIN);
  const BTN_GAME_START = document.getElementById("btn_start");

  if (BTN_GAME_START) {
    BTN_GAME_START.onclick = () => {
      const p1Input = document.getElementById("player1");
      const p2Input = document.getElementById("player2");
      playerNames.x = (p1Input?.value?.trim()) || "Player 1";
      playerNames.o = (p2Input?.value?.trim()) || "Player 2";
      renderBoard(WINDOW_MAIN);
    };
  }
}

function renderBoard(WINDOW_MAIN) {
  createWindowBoard(WINDOW_MAIN);
  attachBoardListeners();
  updateTurnLabel();
}

//---------------- game helpers ------------------
export function updateTurnLabel() {
  const turnMsg = document.getElementById("turn");
  const name = findWinnerName(currentPlayer, playerNames);
  turnMsg.innerText = `Current turn: ${name} (${currentPlayer.toUpperCase()})`;
}

export function attachBoardListeners() {
  const indexToRowCol = [
	[0, 0], [0, 1], [0, 2],
	[1, 0], [1, 1], [1, 2],
	[2, 0], [2, 1], [2, 2],
  ];

  for (let i = 1; i <= 9; i++) {
	const cell = document.getElementById(`cell_${i}`);
	if (!cell) continue;
	const [row, col] = indexToRowCol[i - 1];
	cell.onclick = () => turnController(row, col, cell);
  }
}

export function endGame(WINDOW_MAIN, status) {
  isGameOver = true;
  const winnerName = status === "won"
	? findWinnerName(currentPlayer, playerNames)
	: null;

  createWindowGameOver(WINDOW_MAIN, status, winnerName);
  
  const BTN_PLAY_AGAIN = document.getElementById("btn_play_again");
  if (BTN_PLAY_AGAIN) {
	BTN_PLAY_AGAIN.onclick = () => {
	  resetGame();
	  renderPlayerSelection(WINDOW_MAIN);
	};
  }
}


//---------------- turn controller ------------------
function turnController(row, col, cell) {
  if (isGameOver) return;
  if (board[row][col] !== null) return;

  updateTurnLabel();

  board = makeMove(board, row, col, currentPlayer);
  changeCellState(currentPlayer, cell);

  const hasWon = checkWin(board, row, col, currentPlayer);
  if (hasWon) {
    const WINDOW_MAIN = document.getElementById("main");
    endGame(WINDOW_MAIN, "won");
    return;
  }

  const isDraw = board.flat().every(c => c !== null);
  if (isDraw) {
    const WINDOW_MAIN = document.getElementById("main");
    endGame(WINDOW_MAIN, "draw");
    return;
  }

  currentPlayer = changePlayer(currentPlayer);
  updateTurnLabel();
}

function resetGame() {
  board = Array(3).fill().map(() => Array(3).fill(null));
  currentPlayer = selectRandomPlayer();
  isGameOver = false;
}
