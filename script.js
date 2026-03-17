const board = document.getElementById("board");

let selected = null;

// Chess pieces (Unicode)
const pieces = {
    r: "♜", n: "♞", b: "♝", q: "♛", k: "♚", p: "♟",
    R: "♖", N: "♘", B: "♗", Q: "♕", K: "♔", P: "♙"
};

// Initial board setup
let gameState = [
    ["r","n","b","q","k","b","n","r"],
    ["p","p","p","p","p","p","p","p"],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["","","","","","","",""],
    ["P","P","P","P","P","P","P","P"],
    ["R","N","B","Q","K","B","N","R"]
];

// Create board
function createBoard() {
    board.innerHTML = "";

    for (let row = 0; row < 8; row++) {
        for (let col = 0; col < 8; col++) {

            const square = document.createElement("div");
            square.classList.add("square");

            // Color
            if ((row + col) % 2 === 0) {
                square.classList.add("light");
            } else {
                square.classList.add("dark");
            }

            // Piece
            const piece = gameState[row][col];
            square.textContent = pieces[piece] || "";

            // Click event
            square.addEventListener("click", () => handleClick(row, col, square));

            board.appendChild(square);
        }
    }
}

// Handle click
function handleClick(row, col, square) {
    const piece = gameState[row][col];

    // Select piece
    if (piece && !selected) {
        selected = { row, col };
        square.classList.add("selected");
    }
    // Move piece
    else if (selected) {
        gameState[row][col] = gameState[selected.row][selected.col];
        gameState[selected.row][selected.col] = "";

        selected = null;
        createBoard();
    }
}

// Init
createBoard();