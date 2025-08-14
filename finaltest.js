const container = document.getElementById('container');
const startBtn = document.getElementById('startBtn');
const timerElement = document.getElementById('timer');
const historyElement = document.getElementById('history');

let timerInterval;
let seconds = 0;
let moveCount = 0;
let gameRunning = false;
let gridSize = 4; 
let board = [];


const initialBoxes = [
  { num: 1, bg: '#d4f8e8', color: 'green' },
  { num: 2, bg: '#ffe3e3', color: 'red' },
  { num: 3, bg: '#d6eaff', color: 'blue' },
  { num: 4, bg: '#f1e4ff', color: 'purple' },
  { num: 5, bg: '#fff3b0', color: 'orange' },
  { num: 6, bg: '#ffe3f1', color: 'deeppink' },
  { num: 7, bg: '#d6eaff', color: 'blue' },
  { num: 8, bg: '#f5f5f5', color: 'gray' },
  { num: 9, bg: '#d4f8e8', color: 'green' },
  { num: 10, bg: '#fff3b0', color: 'orange' },
  { num: 11, bg: '#ecffb0', color: 'green' },
  { num: 12, bg: '#ffe3e3', color: 'red' },
  { num: 13, bg: '#d6eaff', color: 'blue' },
  { num: 14, bg: '#f1e4ff', color: 'purple' },
  { num: 15, bg: '#fff3b0', color: 'orange' },
  { num: '', bg: '#000000', color: 'white' } 
];


function renderBoard() {
  container.innerHTML = '';
  board.forEach(box => {
    const div = document.createElement('div');
    div.className = 'box';
    if (box) {
      div.textContent = box.num;
      div.style.backgroundColor = box.bg;
      div.style.color = box.color;
    } else {
      div.textContent = '';
      div.style.backgroundColor = '#000';
      div.style.color = 'white';
    }
    container.appendChild(div);
  });
}



function resetGame() {
  clearInterval(timerInterval);
  seconds = 0;
  moveCount = 0;
  timerElement.textContent = "00:00";
  historyElement.innerHTML = "";
  board = JSON.parse(JSON.stringify(initialBoxes)); 
  renderBoard();
}

function updateTimer() {
  seconds++;
  let min = String(Math.floor(seconds / 60)).padStart(2, '0');
  let sec = String(seconds % 60).padStart(2, '0');
  timerElement.textContent = `${min}:${sec}`;
}



function move(direction) {
  const emptyIndex = board.findIndex(b => b.num === '');
  const emptyRow = Math.floor(emptyIndex / gridSize);
  const emptyCol = emptyIndex % gridSize;

  let targetRow = emptyRow;
  let targetCol = emptyCol;

  if (direction === 'up' && emptyRow < gridSize - 1) targetRow++;
  else if (direction === 'down' && emptyRow > 0) targetRow--;
  else if (direction === 'left' && emptyCol < gridSize - 1) targetCol++;
  else if (direction === 'right' && emptyCol > 0) targetCol--;
  else return;

  const targetIndex = targetRow * gridSize + targetCol;
  [board[emptyIndex], board[targetIndex]] = [board[targetIndex], board[emptyIndex]];
  renderBoard();

  moveCount++; 
}


  document.addEventListener('keydown', (e) => {
  if (!gameRunning) return;
  const keyMap = {
    ArrowUp: 'up', s: 'up',
    ArrowDown: 'down', w: 'down',
    ArrowLeft: 'left', d: 'left',
    ArrowRight: 'right', a: 'right'
  };
  if (keyMap[e.key]) move(keyMap[e.key]);
});


startBtn.addEventListener('click', () => {
  if (!gameRunning) {
    gameRunning = true;
    startBtn.textContent = "Kết thúc";
    startBtn.style.backgroundColor = "red";
    resetGame();
    shuffleBoard();
    timerInterval = setInterval(updateTimer, 1000);
  } else {
    gameRunning = false;
    startBtn.textContent = "Bắt đầu";
    startBtn.style.backgroundColor = "green";

    historyElement.innerHTML = '';
    const row = document.createElement('tr');
    row.innerHTML = `<td>1</td><td>${moveCount} bước</td><td>${timerElement.textContent}</td>`;
    historyElement.appendChild(row);

    clearInterval(timerInterval);
    resetGame();
  }
});


resetGame();

function shuffleBoard() {
  for (let i = board.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [board[i], board[j]] = [board[j], board[i]];
  }
  renderBoard();
}

