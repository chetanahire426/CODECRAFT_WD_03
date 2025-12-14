let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msgContainer = document.querySelector(".msg-container");
let msg = document.querySelector("#msg");

let turnO = true;

let winPatterns = [
  [0, 1, 2],
  [0, 3, 6],
  [0, 4, 8],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [3, 4, 5],
  [6, 7, 8],
];

boxes.forEach((box) => {
  box.addEventListener("click", () => {
    
    if (turnO) {
      box.innerText = "O";
      turnO = false;

    } else {
      box.innerText = "X";
      turnO = true;

    }

    box.disabled = true;
    checkWinner();
  });
});

let disableBoxes = () => {
  for (let b of boxes) {
    b.disabled = true;
  }
};

let enableBoxes = () => {
  for (let b of boxes) {
    b.disabled = false;
    b.innerText = "";
  }
};

let resetGame = () => {
  turnO = true;
  enableBoxes();
  msgContainer.classList.add("hide");
};

let showWinner = (win) => {
  msg.innerText = `Winner is ${win}`;
  msgContainer.classList.remove("hide");
  disableBoxes();
};

let showTie = () => {
  msg.innerText = `It is a tie`;
  msgContainer.classList.remove("hide");
};

let checkWinner = () => {
  for (let p of winPatterns) {
    let p1Val = boxes[p[0]].innerText;
    let p2Val = boxes[p[1]].innerText;
    let p3Val = boxes[p[2]].innerText;

    if (p1Val !== "" && p2Val !== "" && p3Val !== "") {
      if (p1Val === p2Val && p2Val === p3Val) {
        showWinner(p1Val);
      }
    }
  }

  let b = Array.from(boxes).map((box) => {
    if (box.disabled === true) {
      return 0;
    } else {
      return 1;
    }
  });

  if (b.every((i) => i === 0) && b.every((i) => i.innerText !== "")) {
    showTie();
  }
};
resetBtn.addEventListener("click", resetGame);