import checkConstraint from './ConstraintChecker.js';

function solveSudokuBacktracking(puzzle) {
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
        if (checkConstraint(puzzle, row, col, value)) {
            puzzle[row][col] = value;

            //Recursively solve the puzzle
            if (solveSudokuBacktracking(puzzle)) {
                return puzzle;
            }

            //If the value is not valid, reset the cell
            puzzle[row][col] = 0;
        }
    }

    //If no value is valid, the puzzle is unsolvable
    return false;
}

export default solveSudokuBacktracking;