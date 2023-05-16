import { checkConstraintSudoku, checkConstraintKillerSudoku } from "./ConstraintChecker.js";

let tries = 0;

export function solveSudokuBacktracking(puzzle, updateTries) {
    tries = 0;
    return solveSudokuBacktrackingHelper(puzzle, updateTries);
}

function solveSudokuBacktrackingHelper(puzzle, updateTries = () => {}) {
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
            tries++;

            if (tries % 10000 === 0) {
                console.log(tries);
            }

            //If there is a possible solution with the value, return the puzzle
            let result = solveSudokuBacktrackingHelper(puzzle, updateTries);
            if (result) {
                updateTries(tries);
                return result;
            }

            //If there is no possible solution with the value, reset the cell
            puzzle[row][col] = 0;
        }
    }

    //If no value is valid, the puzzle is unsolvable
    return false;
}

export function solveKillerSudokuBacktracking(
    puzzle,
    cages,
    updateTries,
    useMinMaxValues = true,
    sortCages = true,
    fillSingles = true
) {
    tries = 0;
    console.log("Solving killer sudoku!");

    // Sort the cages by size
    if (sortCages) {
        cages = cages.sort((a, b) => a.cells.length - b.cells.length);
    }

    // Fill in the cages with only one cell
    if (fillSingles) {
        for (let i = 0; i < cages.length; i++) {
            const cage = cages[i];
            if (cage.cells.length === 1) {
                const cell = cage.cells[0];
                puzzle[cell[0]][cell[1]] = cage.sum;
                tries++;
            }
        }
    }

    return solveKillerSudokuBacktrackingHelper(puzzle, cages, updateTries, useMinMaxValues, fillSingles);
}

function solveKillerSudokuBacktrackingHelper(puzzle, orderedCages, updateTries, useMinMaxValues, fillSingles) {
    // Get the first cage with more than one cell and with an empty cell
    let currentCage = null;
    const minCageSize = fillSingles ? 2 : 1;
    for (let i = 0; i < orderedCages.length; i++) {
        const cage = orderedCages[i];
        if (cage.cells.length >= minCageSize) {
            const emptyCells = cage.cells.filter((cell) => puzzle[cell[0]][cell[1]] === 0);
            if (emptyCells.length > 0) {
                currentCage = cage;
                break;
            }
        }
    }

    // If there are no cages with more than one cell and with an empty cell, the puzzle is solved
    if (!currentCage) {
        updateTries(tries);
        return puzzle;
    }

    let min = 1;
    let max = 9;
    if (useMinMaxValues) {
        const { min: newMin, max: newMax } = getMinMax(currentCage.sum, currentCage.cells.length);
        min = newMin;
        max = newMax;
    }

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

            //If there is a possible solution with the value, return the solution
            let result = solveKillerSudokuBacktrackingHelper(
                puzzle,
                orderedCages,
                updateTries,
                useMinMaxValues,
                fillSingles
            );
            if (result) {
                return puzzle;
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
