import React from "react";
import Sudoku from "./Sudoku/Sudoku";
import "./App.css";
import { Button, Box, ButtonGroup, Typography, Alert, Snackbar, Rating } from "@mui/material";
import solveSudokuBacktracking from "./Sudoku/Solver";
import generateRandomSudoku from "./Sudoku/Generator";

function App() {
    // const initialPuzzle = generateRandomSudoku();
    const initialPuzzle = [
        [3, 3, 0, 0, 7, 0, 0, 0, 0],
        [6, 0, 0, 1, 0, 5, 0, 0, 0],
        [0, 9, 8, 0, 0, 0, 0, 6, 0],
        [8, 0, 0, 0, 6, 0, 0, 0, 3],
        [4, 0, 0, 8, 0, 3, 0, 0, 1],
        [7, 0, 0, 0, 0, 0, 0, 0, 6],
        [0, 6, 0, 0, 0, 0, 2, 8, 0],
        [0, 0, 0, 4, 0, 9, 0, 0, 5],
        [0, 0, 0, 0, 8, 0, 0, 0, 9],
    ];

    const [puzzle, setPuzzle] = React.useState(initialPuzzle);
    const [key, setKey] = React.useState(0);
    const [alertOpen, setAlertOpen] = React.useState(false);
    const [value, setValue] = React.useState(3);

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

    function generateSudoku(numberOfCellsToRemove) {
        const generatedPuzzle = generateRandomSudoku(value * 10);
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
                        name="simple-controlled"
                        value={value}
                        precision={0.5} 
                        onChange={(event, newValue) => {
                            setValue(newValue);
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

export default App;
