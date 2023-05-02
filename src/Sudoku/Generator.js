import solveSudokuBacktracking from "./Solver.js";

function generateRandomSudoku(cellsToRemove = 40) {
    const grid = [];

    // Fill the grid with zeroes
    for (let i = 0; i < 9; i++) {
        grid[i] = [];
        for (let j = 0; j < 9; j++) {
            grid[i][j] = 0;
        }
    }

    // Fill the diagonal 3x3 boxes
    for (let i = 0; i < 9; i += 3) {
        const values = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                grid[i + j][i + k] = values[j * 3 + k];
            }
        }
    }

    // Fill in the rest of the grid using a backtracking algorithm
    solveSudokuBacktracking(grid);

    // Remove some cells to create an unsolved puzzle
    for (let i = 0; i < cellsToRemove; i++) {
        let row, col;
        do {
            row = Math.floor(Math.random() * 9);
            col = Math.floor(Math.random() * 9);
        } while (grid[row][col] === 0);
        grid[row][col] = 0;
    }

    return grid;
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

export default generateRandomSudoku;
