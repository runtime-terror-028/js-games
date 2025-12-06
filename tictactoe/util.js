console.debug("util.js loaded");

export function makeMove(board, row, col, player) {
  if (board[row][col] === null) {
    board[row][col] = player;
    return board;
  }
  return board;
}

export function changePlayer(player) {
  if (player === "x") {
    return "o";
  } else if (player === "o") {
    return "x";
  } else {
    console.debug("invalid current player:", player);
    return player;
  }
}

export function checkWin(board, row, col, player) {
  // Row
  if (board[row].every(cell => cell === player)) return true;

  // Column
  if (board.every(r => r[col] === player)) return true;

  // Main diagonal
  if (row === col && board.every((r, i) => r[i] === player)) return true;

  // Anti-diagonal
  if ((row + col) === 2 && board.every((r, i) => r[2 - i] === player)) {
    return true;
  }

  return false;
}

export function changeCellState(state, cell) {
  if (!cell) return;
  if (state === "x") {
    cell.style.backgroundColor = "red";
    cell.textContent = "X";
  } else if (state === "o") {
    cell.style.backgroundColor = "green";
    cell.textContent = "O";
  } else if (state === null) {
    cell.style.backgroundColor = "gray";
    cell.textContent = "";
  } else {
    console.debug("invalid cell state:", state);
  }
}

export function windowDisplayToggle(window, status) {
  if (!window) return;
  if (status === "show") {
    window.style.display = "flex";
  } else if (status === "hide") {
    window.style.display = "none";
  } else {
    console.debug("invalid window display status:", status);
  }
}

export function selectRandomPlayer() {
  const randomNum = Math.floor(Math.random() * 2) + 1;
  if (randomNum === 1) {
    return "x";
  } else if (randomNum === 2) {
    return "o";
  } else {
    console.debug("error in selectRandomPlayer()");
    return "x";
  }
}

export function findWinnerName(winnerCode, playerNames) {
  if (winnerCode === "x") {
    return playerNames.x;
  } else if (winnerCode === "o") {
    return playerNames.o;
  } else {
    console.debug("invalid winner code");
    return winnerCode;
  }
}

export function createWindowPlayerSelector(window) {
  window.innerHTML = `
    <div id="window_player_selector">
      <h2 id="title">Tic Tac Toe</h2>
      <h3 id="subtitle">Enter Player Name</h3>
      <div id="player_selector">
        <div id="player_selector_container">
          <input type="text" id="player1" placeholder="Player 1">
          <input type="text" id="player2" placeholder="Player 2">
        </div>
        <button id="btn_start">Start Game</button>
      </div>
    </div>
  `;
  return window;
}

export function createWindowBoard(window) {
  window.innerHTML = `
    <h3 id="turn"></h3>
    <div id="cell_container">
      <div class="cell" id="cell_1"></div>
      <div class="cell" id="cell_2"></div>
      <div class="cell" id="cell_3"></div>
      <div class="cell" id="cell_4"></div>
      <div class="cell" id="cell_5"></div>
      <div class="cell" id="cell_6"></div>
      <div class="cell" id="cell_7"></div>
      <div class="cell" id="cell_8"></div>
      <div class="cell" id="cell_9"></div>
    </div>
  `;
  return window;
}

export function createWindowGameOver(window, status, winnerName) {
  let message = '';
  if (status === 'won') {
    message = `Winner: ${winnerName}`;
  } else if (status === 'draw') {
    message = 'Draw!';
  } else {
    console.debug('invalid end game status');
    message = 'Game Over';
  }

  window.innerHTML = `
    <div id="window_game_over">
      <h2 id="winner_name">${message}</h2>
      <h4 id="play_game">Play Again</h4>
      <button id="btn_play_again">Play Again</button>
    </div>
  `;
  return window;
}

