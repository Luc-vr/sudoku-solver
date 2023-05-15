import React from "react";
import Sudoku from "./Sudoku";
import "./Sudoku.css";
import { Button, Box, Typography, Alert, Snackbar, Rating } from "@mui/material";
import {solveSudokuBacktracking} from "../Logic/Solver";
import {generateUnsolvedSudoku} from "../Logic/Generator";

function SudokuComponent() {
    const initialPuzzle = generateUnsolvedSudoku();

    const [puzzle, setPuzzle] = React.useState(initialPuzzle);
    const [key, setKey] = React.useState(0);
    const [alertOpen, setAlertOpen] = React.useState(false);
    const [difficultyValue, setDifficultyValue] = React.useState(3);

    const handleClose = () => {
        setAlertOpen(false);
    };

    function solveSudoku() {
        const solvedPuzzle = solveSudokuBacktracking(puzzle);
        if (!solvedPuzzle) {
            setAlertOpen(true);
        } else {
            setPuzzle(solvedPuzzle);
            setKey(key + 1);
        }
    }

    function generateSudoku() {
        const numberOfCellsToRemove = (difficultyValue + 1) * 10;
        const generatedPuzzle = generateUnsolvedSudoku(numberOfCellsToRemove);
        setPuzzle(generatedPuzzle);
        setKey(key + 1);
    }

    return (
        <div align="center" className="App">
            <Snackbar
                open={alertOpen}
                autoHideDuration={2000}
                onClose={handleClose}
                anchorOrigin={{
                    vertical: "bottom",
                    horizontal: "center",
                }}
            >
                <Alert variant="filled" severity="error" sx={{ width: "100%" }}>
                    Sudoku cannot be solved!
                </Alert>
            </Snackbar>

            <Typography variant="h3">Sudoku solver</Typography>
            <Box my={3} display="flex" justifyContent="center" alignItems="center">
                <Box display="flex" flexDirection="column" alignItems="center">
                    <Typography>Difficulty</Typography>
                    <Rating
                        name="difficulty"
                        value={difficultyValue}
                        precision={0.5} 
                        onChange={(event, newValue) => {
                            setDifficultyValue(newValue);
                        }}
                    />
                </Box>
                <Box ml={1} display="flex" alignItems="center">
                    <Button variant="outlined" color="primary" onClick={() => generateSudoku(25)}>
                        Generate
                    </Button>
                </Box>
            </Box>
            <Button variant="contained" sx={{ mb: 2 }} color="primary" onClick={() => solveSudoku()}>
                Solve
            </Button>

            <Sudoku puzzle={puzzle} key={key} />
        </div>
    );
}

export default SudokuComponent;
