function checkRowConstraint(puzzle, row, value) {
    for (let i = 0; i < 9; i++) {
        if (puzzle[row][i] === value) {
            return false;
        }
    }
    return true;
}

function checkColumnConstraint(puzzle, col, value) {
    for (let i = 0; i < 9; i++) {
        if (puzzle[i][col] === value) {
            return false;
        }
    }
    return true;
}

function checkBoxConstraint(puzzle, row, col, value) {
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

export function checkConstraintSudoku(puzzle, row, col, value) {
    return (
        checkRowConstraint(puzzle, row, value) &&
        checkColumnConstraint(puzzle, col, value) &&
        checkBoxConstraint(puzzle, row, col, value)
    );
}

function checkCageConstraint(puzzle, cage, row, col, value) {
    if (cage.cells.length === 1 && cage.cells[0][0] === row && cage.cells[0][1] === col) {
        return value === cage.sum;
    }

    if (isLastCellOfCage(puzzle, cage, row, col)) {
        return isCageSolved(puzzle, cage, value);
    }

    let sum = 0;
    for (let i = 0; i < cage.cells.length; i++) {
        const cell = cage.cells[i];
        if ((cell[0] === row && cell[1] === col) || puzzle[cell[0]][cell[1]] === 0) {
            continue;
        }
        sum += puzzle[cell[0]][cell[1]];
    }
    const isValid = sum + value <= cage.sum;
    return isValid;
}

function isLastCellOfCage(puzzle, cage, row, col) {
    // For each cell in the cage, check if it is already filled in the puzzle
    for (let i = 0; i < cage.cells.length; i++) {
        const cell = cage.cells[i];
        // If the cell is 0 and is not the current cell, the cage is not solved yet
        if (puzzle[cell[0]][cell[1]] === 0 && !(cell[0] === row && cell[1] === col)) {
            return false;
        }
    }
    return true;
}

function isCageSolved(puzzle, cage, value) {
    let sum = 0;
    for (let i = 0; i < cage.cells.length; i++) {
        const cell = cage.cells[i];
        sum += puzzle[cell[0]][cell[1]];
    }
    return sum + value === cage.sum;
}


export function checkConstraintKillerSudoku(puzzle, cages, row, col, value) {
    // Get the cage the cell belongs to
    let currentCage = null;
    cages.forEach(cage => {
        if (cage.cells.some(cell => cell[0] === row && cell[1] === col)) {
            currentCage = cage;
        }
    });

    return (
        checkRowConstraint(puzzle, row, value) &&
        checkColumnConstraint(puzzle, col, value) &&
        checkBoxConstraint(puzzle, row, col, value) &&
        checkCageConstraint(puzzle, currentCage, row, col, value)
    );
}
