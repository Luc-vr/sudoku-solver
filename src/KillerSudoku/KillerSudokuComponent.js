import React from "react";
import "./KillerSudoku.css";
import KillerSudoku from "./KillerSudoku";
import { Button, Box, Typography, Alert, Snackbar } from "@mui/material";
import solveKillerSudokuBacktracking from "../Logic/Solver";
import {generateKillerSudoku} from "../Logic/Generator";

function KillerSudokuComponent() {
    const initialPuzzle = generateKillerSudoku();

    const [puzzle, setPuzzle] = React.useState(initialPuzzle);
    const [key, setKey] = React.useState(0);
    const [alertOpen, setAlertOpen] = React.useState(false);

    const handleClose = () => {
        setAlertOpen(false);
    };

    function solveKillerSudoku() {
        const solvedPuzzle = solveKillerSudokuBacktracking(puzzle);
        if (!solvedPuzzle) {
            setAlertOpen(true);
        } else {
            setPuzzle(solvedPuzzle);
            setKey(key + 1);
        }
    }

    function generateNewKillerSudoku() {
        const generatedPuzzle = generateKillerSudoku();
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
                    KillerSudoku cannot be solved!
                </Alert>
            </Snackbar>

            <Typography variant="h3">KillerSudoku solver</Typography>
            <Box my={3} display="flex" justifyContent="center" alignItems="center">
                <Box ml={1} display="flex" alignItems="center">
                    <Button variant="outlined" color="primary" onClick={() => generateNewKillerSudoku()}>
                        Generate
                    </Button>
                </Box>
            </Box>
            <Button variant="contained" sx={{ mb: 2 }} color="primary" onClick={() => solveKillerSudoku()}>
                Solve
            </Button>

            <KillerSudoku puzzle={puzzle} key={key} />
        </div>
    );
}

export default KillerSudokuComponent;
