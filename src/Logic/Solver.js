import { checkConstraintSudoku, checkConstraintKillerSudoku } from "./ConstraintChecker.js";

let tries = 0;

export function solveSudokuBacktracking(puzzle) {
    //Find the first empty cell
    let row = -1;
    let col = -1;
    let isEmpty = false;
    for (let i = 0; i < 9; i++) {
        for (let j = 0; j < 9 && !isEmpty; j++) {
            if (puzzle[i][j] === 0) {
                row = i;
                col = j;
                isEmpty = true;
            }
        }
    }

    //If there are no empty cells, the puzzle is solved
    if (!isEmpty) {
        return puzzle;
    }

    //Try all possible values for the empty cell
    for (let value = 1; value <= 9; value++) {
        //Check if the value is valid
        if (checkConstraintSudoku(puzzle, row, col, value)) {
            puzzle[row][col] = value;

            //If there is a possible solution with the value, return the puzzle
            let result = solveSudokuBacktracking(puzzle);
            if (result) {
                return result;
            }

            //If there is no possible solution with the value, reset the cell
            puzzle[row][col] = 0;
        }
    }

    //If no value is valid, the puzzle is unsolvable
    return false;
}

export function solveKillerSudokuBacktracking(puzzle, cages, onNewValue) {
    tries = 0;
    console.log("Solving killer sudoku!");

    // Sort the cages by size
    const orderedCages = cages.sort((a, b) => a.cells.length - b.cells.length);

    // Fill in the cages with only one cell
    for (let i = 0; i < orderedCages.length; i++) {
        const cage = orderedCages[i];
        if (cage.cells.length === 1) {
            const cell = cage.cells[0];
            puzzle[cell[0]][cell[1]] = cage.sum;
        }
    }

    return solveKillerSudokuBacktrackingHelper(puzzle, orderedCages, onNewValue);
    
}

function solveKillerSudokuBacktrackingHelper(puzzle, orderedCages, onNewValue) {

    // Get the first cage with more than one cell and with an empty cell
    let currentCage = null;
    for (let i = 0; i < orderedCages.length; i++) {
        const cage = orderedCages[i];
        if (cage.cells.length > 1) {
            const emptyCells = cage.cells.filter((cell) => puzzle[cell[0]][cell[1]] === 0);
            if (emptyCells.length > 0) {
                currentCage = cage;
                break;
            }
        }
    }

    // If there are no cages with more than one cell and with an empty cell, the puzzle is solved
    if (!currentCage) {
        return true;
    }

    // Calculate the minimal and maximal possible value for the empty cell in the cage
    const { min, max } = getMinMax(currentCage.sum, currentCage.cells.length);

    //Find the first empty cell in the cage
    let row = -1;
    let col = -1;
    for (let i = 0; i < currentCage.cells.length; i++) {
        const cell = currentCage.cells[i];
        if (puzzle[cell[0]][cell[1]] === 0) {
            row = cell[0];
            col = cell[1];
            break;
        }
    }

    //Try all possible values for the empty cell
    for (let value = min; value <= max; value++) {
        //Check if the value is valid
        if (checkConstraintKillerSudoku(puzzle, orderedCages, row, col, value)) {
            puzzle[row][col] = value;
            tries++;
            if (tries % 100000 === 0) {
                console.log(tries.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ","));
            }

            //If there is a possible solution with the value, return true
            let result = solveKillerSudokuBacktrackingHelper(puzzle, orderedCages, onNewValue);
            if (result) {
                onNewValue(tries);
                return true;
            }

            //If there is no possible solution with the value, reset the cell
            puzzle[row][col] = 0;
        }
    }

    //If no value is valid, the puzzle is unsolvable
    return false;
}

function getMinMax(sum, numCells) {
    const max = Math.min(9, sum - (numCells - 1));
    const min = Math.max(1, sum - 9 * (numCells - 1));
    return { min, max };
}