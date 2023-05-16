import React from "react";
import "./KillerSudoku.css";
import KillerSudoku from "./KillerSudoku";
import {
    Button,
    Box,
    Typography,
    Alert,
    Snackbar,
    Slider,
    Grid,
    FormGroup,
    FormControlLabel,
    Switch,
} from "@mui/material";
import { solveKillerSudokuBacktracking } from "../Logic/Solver";
import { generateKillerSudoku, generateEmptySudoku } from "../Logic/Generator";

function KillerSudokuComponent() {
    // Create an empty 9x9 grid
    const initialPuzzle = generateEmptySudoku();
    const initialCages = generateKillerSudoku();

    const [puzzle, setPuzzle] = React.useState(initialPuzzle);
    const [cages, setCages] = React.useState(initialCages);
    const [key, setKey] = React.useState(0);
    const [alertOpen, setAlertOpen] = React.useState(false);
    const [maxCageSize, setMaxCageSize] = React.useState(4);
    const [tries, setTries] = React.useState(0);
    const [useMinMaxValues, setUseMinMaxValues] = React.useState(true);
    const [useSortedCages, setUseSortedCages] = React.useState(true);
    const [useFilledSingleCages, setUseFilledSingleCages] = React.useState(true);

    const handleClose = () => {
        setAlertOpen(false);
    };

    function solveKillerSudoku() {
        const emptyGrid = generateEmptySudoku();
        setPuzzle(emptyGrid);
        setCages(cages);
        setKey(key + 1);

        const orderedCages = cages.sort((a, b) => a.cells.length - b.cells.length);

        const solved = solveKillerSudokuBacktracking(
            emptyGrid,
            orderedCages,
            setTries,
            useMinMaxValues,
            useSortedCages,
            useFilledSingleCages
        );

        if (solved) {
            setPuzzle(solved);
            setKey(key + 1);
        } else {
            setAlertOpen(true);
        }
    }

    function generateNewKillerSudoku() {
        const generatedCages = generateKillerSudoku(maxCageSize);
        const emptyPuzzle = generateEmptySudoku();
        setCages(generatedCages);
        setPuzzle(emptyPuzzle);
        setKey(key + 1);
        setTries(0);
    }

    const handleMaxCageSizeChange = (event, value) => {
        setMaxCageSize(value);
    };

    return (
        <div
            className="App"
            style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100vh" }}
        >
            <Grid container spacing={2} sx={{ maxWidth: "1200px" }}>
                <Grid item xs={12} md={6}>
                    <Box display="flex" flexDirection="column" alignItems="center" mb={2}>
                        <Typography variant="h4">KillerSudoku solver</Typography>
                        <Box my={1}>
                            <Typography variant="h6">Max cage size</Typography>
                            <Slider
                                value={maxCageSize}
                                onChange={handleMaxCageSizeChange}
                                min={2}
                                marks
                                valueLabelDisplay="auto"
                                max={9}
                                defaultValue={4}
                                step={1}
                                sx={{ width: "300px" }}
                            />
                        </Box>
                        <Button variant="outlined" color="primary" onClick={() => generateNewKillerSudoku()}>
                            Generate
                        </Button>
                        <Box display="flex" flexDirection="column" alignItems="center" my={2}>
                            <FormGroup>
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={useMinMaxValues}
                                            onChange={() => setUseMinMaxValues(!useMinMaxValues)}
                                        />
                                    }
                                    label={
                                        <span style={{ color: 'green' }}>Use min/max values</span>
                                    }
                                />
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={useSortedCages}
                                            onChange={() => setUseSortedCages(!useSortedCages)}
                                        />
                                    }
                                    label={
                                        <span style={{ color: 'red' }}>Sort cages small to large</span>
                                    }
                                />
                                <FormControlLabel
                                    control={
                                        <Switch
                                            checked={useFilledSingleCages}
                                            onChange={() => setUseFilledSingleCages(!useFilledSingleCages)}
                                        />
                                    }
                                    label={
                                        <span style={{ color: 'red' }}>Start with filled single cages</span>
                                    }
                                />
                            </FormGroup>
                        </Box>
                        <Button variant="contained" sx={{ mt: 2 }} color="primary" onClick={() => solveKillerSudoku()}>
                            Solve
                        </Button>
                        <Typography variant="h6" sx={{ mt: 2 }}>
                            Tries: {tries.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")}
                        </Typography>
                    </Box>
                </Grid>
                <Grid item xs={12} md={6}>
                    <KillerSudoku puzzle={puzzle} cages={cages} key={key} />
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
                            KillerSudoku cannot be solved!
                        </Alert>
                    </Snackbar>
                </Grid>
            </Grid>
        </div>
    );
}

export default KillerSudokuComponent;
