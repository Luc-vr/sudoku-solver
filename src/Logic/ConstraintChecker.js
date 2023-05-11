export function checkConstraintSudoku(puzzle, row, col, value) {
    // Constraint 1: No duplicate values in a row
    for (let i = 0; i < 9; i++) {
        if (puzzle[row][i] === value) {
            return false;
        }
    }

    // Constraint 2: No duplicate values in a column
    for (let i = 0; i < 9; i++) {
        if (puzzle[i][col] === value) {
            return false;
        }
    }

    // Constraint 3: No duplicate values in a 3x3 box
    const boxRow = Math.floor(row / 3) * 3;
    const boxCol = Math.floor(col / 3) * 3;

    for (let i = boxRow; i < boxRow + 3; i++) {
        for (let j = boxCol; j < boxCol + 3; j++) {
            if (puzzle[i][j] === value) {
                return false;
            }
        }
    }
    
    return true;
}

export function checkConstraintKillerSudoku(puzzle, row, col, value) {
    return true;
}