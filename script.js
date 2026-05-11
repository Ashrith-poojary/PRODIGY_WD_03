const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");
const restartBtn = document.getElementById("restartBtn");

let currentPlayer = "X";
let gameActive = true;

let board = ["", "", "", "", "", "", "", "", ""];

const winningConditions = [
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
];

function handleCellClick(e){

  const index = e.target.dataset.index;

  if(board[index] !== "" || !gameActive){
    return;
  }

  board[index] = currentPlayer;
  e.target.textContent = currentPlayer;

  if(currentPlayer === "X"){
    e.target.classList.add("x");
  }else{
    e.target.classList.add("o");
  }

  checkWinner();

  currentPlayer = currentPlayer === "X" ? "O" : "X";

  if(gameActive){
    statusText.textContent = `Player ${currentPlayer}'s Turn`;
  }
}

function checkWinner(){

  let roundWon = false;

  for(let i = 0; i < winningConditions.length; i++){

    const [a,b,c] = winningConditions[i];

    if(
      board[a] &&
      board[a] === board[b] &&
      board[a] === board[c]
    ){

      cells[a].classList.add("winner");
      cells[b].classList.add("winner");
      cells[c].classList.add("winner");

      roundWon = true;
      break;
    }
  }

  if(roundWon){
    statusText.textContent = `🎉 Player ${currentPlayer} Wins!`;
    gameActive = false;
    return;
  }

  if(!board.includes("")){
    statusText.textContent = "🤝 Match Draw!";
    gameActive = false;
  }
}

function restartGame(){

  currentPlayer = "X";
  gameActive = true;

  board = ["", "", "", "", "", "", "", "", ""];

  statusText.textContent = `Player ${currentPlayer}'s Turn`;

  cells.forEach(cell => {
    cell.textContent = "";
    cell.classList.remove("x", "o", "winner");
  });
}

cells.forEach(cell => {
  cell.addEventListener("click", handleCellClick);
});

restartBtn.addEventListener("click", restartGame);