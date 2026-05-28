const gridContainer =
    document.getElementById("sudokuGrid");

const createBtn =
    document.getElementById("createBtn");

const solveBtn =
    document.getElementById("solveBtn");

const clearBtn =
    document.getElementById("clearBtn");

const gridSizeSelect =
    document.getElementById("gridSize");

const chatBox =
    document.getElementById("chatBox");

let currentSize = 9;

/* Add Chat Message */

function addMessage(message, type = "bot") {

    const msg = document.createElement("div");

    msg.classList.add(
        type === "bot"
            ? "bot-message"
            : "user-message"
    );

    msg.innerText = message;

    chatBox.appendChild(msg);

    chatBox.scrollTop =
        chatBox.scrollHeight;
}

/* Create Grid */

function createGrid(size) {

    gridContainer.innerHTML = "";

    currentSize = size;

    gridContainer.style.gridTemplateColumns =
        `repeat(${size}, 45px)`;

    for (let i = 0; i < size * size; i++) {

        const input =
            document.createElement("input");

        input.type = "number";

        input.min = "1";
        input.max = size;

        gridContainer.appendChild(input);
    }

    addMessage(
        `${size} x ${size} Sudoku Grid Created`,
        "bot"
    );
}

/* Get Board */

function getBoard() {

    const inputs =
        document.querySelectorAll(
            ".sudoku-grid input"
        );

    let board = [];

    for (let row = 0; row < currentSize; row++) {

        let currentRow = [];

        for (let col = 0; col < currentSize; col++) {

            const value =
                inputs[row * currentSize + col].value;

            currentRow.push(
                value === ""
                    ? 0
                    : Number(value)
            );
        }

        board.push(currentRow);
    }

    return board;
}

/* Set Board */

function setBoard(board) {

    const inputs =
        document.querySelectorAll(
            ".sudoku-grid input"
        );

    for (let row = 0; row < currentSize; row++) {

        for (let col = 0; col < currentSize; col++) {

            inputs[
                row * currentSize + col
            ].value =
                board[row][col] === 0
                    ? ""
                    : board[row][col];
        }
    }
}

/* Sudoku Solver */

function solveSudoku(board) {

    for (let row = 0; row < currentSize; row++) {

        for (let col = 0; col < currentSize; col++) {

            if (board[row][col] === 0) {

                for (let num = 1; num <= currentSize; num++) {

                    if (isValid(board, row, col, num)) {

                        board[row][col] = num;

                        if (solveSudoku(board)) {

                            return true;
                        }

                        board[row][col] = 0;
                    }
                }

                return false;
            }
        }
    }

    return true;
}

/* Check Valid */

function isValid(board, row, col, num) {

    for (let x = 0; x < currentSize; x++) {

        if (
            board[row][x] === num ||
            board[x][col] === num
        ) {

            return false;
        }
    }

    const boxSize =
        Math.sqrt(currentSize);

    const startRow =
        row - row % boxSize;

    const startCol =
        col - col % boxSize;

    for (let i = 0; i < boxSize; i++) {

        for (let j = 0; j < boxSize; j++) {

            if (
                board[i + startRow][j + startCol]
                === num
            ) {

                return false;
            }
        }
    }

    return true;
}

/* Create Button */

createBtn.addEventListener("click", () => {

    const size =
        Number(gridSizeSelect.value);

    addMessage(
        `User selected ${size} x ${size} grid`,
        "user"
    );

    createGrid(size);
});

/* Solve Button */

solveBtn.addEventListener("click", () => {

    addMessage(
        "Solving Sudoku...",
        "user"
    );

    const board = getBoard();

    if (solveSudoku(board)) {

        setBoard(board);

        addMessage(
            "Sudoku Solved Successfully ✅",
            "bot"
        );
    }

    else {

        addMessage(
            "No Solution Found ❌",
            "bot"
        );
    }
});

/* Clear Button */

clearBtn.addEventListener("click", () => {

    const inputs =
        document.querySelectorAll(
            ".sudoku-grid input"
        );

    inputs.forEach(input => {

        input.value = "";
    });

    addMessage(
        "Grid Cleared 🧹",
        "bot"
    );
});

/* Default Grid */

createGrid(9);