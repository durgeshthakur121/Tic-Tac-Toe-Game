let boxes = document.querySelectorAll(".box");
let reset = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let newgame = document.querySelector("#new-btn");
let msg = document.querySelector("#msg");

let turnO = true;
let gameOver = false;
const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8]
];

const disableAllBoxes = () => {
    boxes.forEach((box) => box.disabled = true);
};

const resetGame = () => {
    boxes.forEach((box) => {
        box.innerText = "";
        box.disabled = false;
    });
    turnO = true;
    gameOver = false;
    msgContainer.classList.add("hide");
    
};

const ShowWinner = (winner) => {     //winner is a parameter of the valofBox1
    msg.innerText = `Congratulations, Winner is ${winner}`;
    msgContainer.classList.remove("hide");
    gameOver = true;
    disableAllBoxes();
};

const checkWinner = () => {
    for (let pattern of winPatterns) {
        let valofBox1 = boxes[pattern[0]].innerText;
        let valofBox2 = boxes[pattern[1]].innerText;
        let valofBox3 = boxes[pattern[2]].innerText;

        if (valofBox1 !== "" && valofBox2 !== "" && valofBox3 !== "") {
            if (valofBox1 === valofBox2 && valofBox2 === valofBox3) {
                ShowWinner(valofBox1);
                
            }
        }
    }

    const allBoxesFilled = Array.from(boxes).every((box) => box.innerText !== "");
    if (!gameOver && allBoxesFilled) {
        msg.innerText = "Draw!, Try again";
        msgContainer.classList.remove("hide");
        gameOver = true;
    }
};

boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (gameOver || box.disabled) return;

        if (turnO) {
            box.innerText = "O";
        } else {
            box.innerText = "X";
        }

        turnO = !turnO;
        box.disabled = true;
        checkWinner();
    });
});

reset.addEventListener("click", resetGame);
newgame.addEventListener("click", resetGame);

