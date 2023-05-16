import React from "react";
import Sudoku from "./Sudoku";
import "./Sudoku.css";
import { Button, Box, Typography, Alert, Snackbar, Rating, Grid } from "@mui/material";
import { solveSudokuBacktracking } from "../Logic/Solver";
import { generateUnsolvedSudoku } from "../Logic/Generator";

function SudokuComponent() {
    const initialPuzzle = generateUnsolvedSudoku();

    const [puzzle, setPuzzle] = React.useState(initialPuzzle);
    const [key, setKey] = React.useState(0);
    const [alertOpen, setAlertOpen] = React.useState(false);
    const [difficultyValue, setDifficultyValue] = React.useState(3);
    const [tries, setTries] = React.useState(0);

    const handleClose = () => {
        setAlertOpen(false);
    };

    function solveSudoku() {
        const solvedPuzzle = solveSudokuBacktracking(puzzle, setTries);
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
        <div
            className="App"
            style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}
        >
            <Grid container spacing={2} sx={{ maxWidth: "1200px" }}>
                <Grid item xs={12} md={6}>
                    <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
                        <Typography variant="h4">Sudoku solver</Typography>
                        <Box display="flex" flexDirection="column" alignItems="center" my={2}>
                            <Typography variant="h6">Difficulty</Typography>
                            <Rating
                                name="difficulty"
                                value={difficultyValue}
                                precision={0.5}
                                onChange={(event, newValue) => {
                                    setDifficultyValue(newValue);
                                }}
                            />
                        </Box>
                        <Button variant="outlined" color="primary" onClick={() => generateSudoku(25)}>
                            Generate
                        </Button>
                        <Button variant="contained" sx={{ my: 2 }} color="primary" onClick={() => solveSudoku()}>
                            Solve
                        </Button>
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Tries: {tries.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                        </Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <Sudoku puzzle={puzzle} key={key} />
                </Grid>
                <Grid item xs={12}>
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
                </Grid>
            </Grid>
        </div>
    );
}
export default SudokuComponent;
