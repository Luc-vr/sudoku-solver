import {solveSudokuBacktracking} from "./Solver.js";

export function generateEmptySudoku() {
    const grid = [];

    // Fill the grid with zeroes
    for (let i = 0; i < 9; i++) {
        grid[i] = [];
        for (let j = 0; j < 9; j++) {
            grid[i][j] = 0;
        }
    }

    return grid;
}

export function generateSolvedSudoku() {
    const grid = generateEmptySudoku();

    // Fill the diagonal 3x3 boxes
    for (let i = 0; i < 9; i += 3) {
        const values = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
        for (let j = 0; j < 3; j++) {
            for (let k = 0; k < 3; k++) {
                grid[i + j][i + k] = values[j * 3 + k];
            }
        }
    }

    // Fill in the rest of the grid using the backtracking algorithm
    let solveSudoku = solveSudokuBacktracking(grid);
    return solveSudoku;
}

export function generateUnsolvedSudoku(cellsToRemove = 40) {
    // Generate a solved sudoku
    let grid = generateSolvedSudoku();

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

export function generateKillerSudoku(maxCageSize = 4) {
    // Generate a solved sudoku
    let grid = generateSolvedSudoku();

    let cages = [];

    // Pick a random uncaged cell
    let uncagedCell = getUncagedCell(grid);

    // While there are uncaged cells in the grid
    while (uncagedCell !== null) {
        // Pick a random cage size between 2 and maxCageSize
        let cageSize = Math.floor(Math.random() * (maxCageSize - 1)) + 1;

        // Create a cage and add the cell to it
        let cage = { cells: [], sum: 0 };
        let [row, col] = uncagedCell;

        addCellToCage(cage, row, col, grid);

        for (let i = 0; i < cageSize; i++) {
            // Pick a random empty cell around the current cell
            let newNeighbour = pickNeighbouringCell(grid, row, col);

            // If there are no empty cells around the current cell, break
            if (newNeighbour === null) {
                break;
            }

            // Add the new cell to the cage
            addCellToCage(cage, newNeighbour[0], newNeighbour[1], grid);

            // Update the current cell
            row = newNeighbour[0];
            col = newNeighbour[1];
        }

        // Add the cage to the list of cages
        cages.push(cage);

        // Pick a random uncaged cell
        uncagedCell = getUncagedCell(grid);
    }

    // For each cage, add a random color
    for (let i = 0; i < cages.length; i++) {
        cages[i].color = selectColor(i);
      }
      

    // Only cages have to be returned, the grid should always be empty
    return cages;
}

function addCellToCage(cage, row, col, grid) {
    cage.cells.push([row, col]);
    cage.sum += grid[row][col];

    // Set the value of the cell to 0 in the original grid
    grid[row][col] = 0;
}

function pickNeighbouringCell(grid, row, col) {
    // Check if there are any empty cells around the current cell
    let emptyCells = [];
    if (row > 0 && grid[row - 1][col] !== 0) {
        emptyCells.push([row - 1, col]);
    }
    if (row < 8 && grid[row + 1][col] !== 0) {
        emptyCells.push([row + 1, col]);
    }
    if (col > 0 && grid[row][col - 1] !== 0) {
        emptyCells.push([row, col - 1]);
    }
    if (col < 8 && grid[row][col + 1] !== 0) {
        emptyCells.push([row, col + 1]);
    }

    // If there are no empty cells around the current cell, return null
    if (emptyCells.length === 0) {
        return null;
    }

    // Pick a random empty cell
    const randomIndex = Math.floor(Math.random() * emptyCells.length);
    const [newRow, newCol] = emptyCells[randomIndex];

    // Return the coordinates of the empty cell
    return [newRow, newCol];
}

function getUncagedCell(grid) {
    let uncagedCells = [];

    // Find all uncaged cells
    for (let row = 0; row < 9; row++) {
        for (let col = 0; col < 9; col++) {
            // If the cell is not caged, add it to the list of uncaged cells
            if (grid[row][col] !== 0) {
                uncagedCells.push([row, col]);
            }
        }
    }

    // If there are no uncaged cells, return null
    if (uncagedCells.length === 0) {
        return null;
    }

    // Pick a random uncaged cell
    const randomIndex = Math.floor(Math.random() * uncagedCells.length);

    // Return the coordinates of the uncaged cell
    return uncagedCells[randomIndex];
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// Generates a random pastel color
function selectColor(number) {
    const hue = number * 137.508; // use golden angle approximation
    return `hsl(${hue},50%,75%)`;
  }
