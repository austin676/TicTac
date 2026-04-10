let boxes = document.querySelectorAll(".box");
let rebtn = document.querySelector("#reset-btn");
let newgamebtn = document.querySelector("#new-btn");
let msgcontainer = document.querySelector(".msg-contain");
let msg = document.querySelector("#msg");
let modeSelect = document.querySelector("#mode-select");
let difficultySelect = document.querySelector("#difficulty-select");

let turnO = true; //plyer x, plyer o
let gameOver = false;

const winpatterns =[
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
];
boxes.forEach((box) =>{
    box.addEventListener("click",() =>{
        if (gameOver || box.innerText !== "") {
            return;
        }

        if (modeSelect.value === "computer" && !turnO) {
            return;
        }

        if(turnO){
            box.innerText = "O";
            turnO = false;
        } else{
            box.innerText = "X";
            turnO = true;
        }
        box.disabled = true;

        if (!checkwinner()) {
            checkdraw();
            if (!gameOver && modeSelect.value === "computer" && !turnO) {
                setTimeout(computerMove, 350);
            }
        }
    });
});

const disableboxes = () => {
    for(let box of boxes){
        box.disabled = true;
    }
};
const enableboxes = () => {
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";
    }
};
const getAvailableMoves = () => {
    let availableMoves = [];
    boxes.forEach((box, index) => {
        if (box.innerText === "") {
            availableMoves.push(index);
        }
    });
    return availableMoves;
};
const getWinnerForBoard = () => {
    for(let pattern of winpatterns){
        let pos1val = boxes[pattern[0]].innerText;
        let pos2val = boxes[pattern[1]].innerText;
        let pos3val = boxes[pattern[2]].innerText;

        if(pos1val != "" && pos2val != "" && pos3val != ""){
            if(pos1val === pos2val && pos2val === pos3val){
                return pos1val;
            }
        }
    }
    return null;
};
const showwinner = (winner) =>{
    msg.innerText = `Congratulations ${winner}`;
    msgcontainer.classList.remove("hide");
    gameOver = true;
    disableboxes();
};
const checkwinner = () =>{
    const winner = getWinnerForBoard();
    if (winner) {
        showwinner(winner);
        return true;
    }
    return false;
};
const checkdraw = () => {
    if (getAvailableMoves().length === 0 && !gameOver) {
        msg.innerText = "It's a draw";
        msgcontainer.classList.remove("hide");
        gameOver = true;
        disableboxes();
        return true;
    }
    return false;
};
const makeMove = (index, symbol) => {
    const box = boxes[index];
    if (!box || box.innerText !== "" || gameOver) {
        return;
    }

    box.innerText = symbol;
    box.disabled = true;
};
const pickBestMove = () => {
    const computerSymbol = "X";
    const playerSymbol = "O";
    const availableMoves = getAvailableMoves();

    for (const move of availableMoves) {
        boxes[move].innerText = computerSymbol;
        if (getWinnerForBoard() === computerSymbol) {
            boxes[move].innerText = "";
            return move;
        }
        boxes[move].innerText = "";
    }

    for (const move of availableMoves) {
        boxes[move].innerText = playerSymbol;
        if (getWinnerForBoard() === playerSymbol) {
            boxes[move].innerText = "";
            return move;
        }
        boxes[move].innerText = "";
    }

    if (boxes[4].innerText === "") {
        return 4;
    }

    const corners = [0, 2, 6, 8].filter((index) => boxes[index].innerText === "");
    if (corners.length > 0) {
        return corners[Math.floor(Math.random() * corners.length)];
    }

    return availableMoves[Math.floor(Math.random() * availableMoves.length)];
};
const computerMove = () => {
    if (gameOver || modeSelect.value !== "computer" || turnO) {
        return;
    }

    const availableMoves = getAvailableMoves();
    if (availableMoves.length === 0) {
        checkdraw();
        return;
    }

    let moveIndex;
    if (difficultySelect.value === "hard") {
        moveIndex = pickBestMove();
    } else {
        moveIndex = availableMoves[Math.floor(Math.random() * availableMoves.length)];
    }

    makeMove(moveIndex, "X");
    turnO = true;

    if (!checkwinner()) {
        checkdraw();
    }
};
const resetGame = () =>{
    turnO = true;
    gameOver = false;
    enableboxes();
    msgcontainer.classList.add("hide");
    difficultySelect.disabled = modeSelect.value !== "computer";
};
newgamebtn.addEventListener("click", resetGame);
rebtn.addEventListener("click", resetGame);
modeSelect.addEventListener("change", () => {
    difficultySelect.disabled = modeSelect.value !== "computer";
    resetGame();
});

difficultySelect.disabled = modeSelect.value !== "computer";