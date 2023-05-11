import React from "react";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import SudokuComponent from "./Sudoku/SudokuComponent";
import KillerSudokuComponent from "./KillerSudoku/KillerSudokuComponent";
import App from "./App";

const AppRoutes = () => {
    return (
        <Router>
            <Routes>
                <Route path="/" element={<App />} />
                <Route path="/sudoku" element={<SudokuComponent />} />
                <Route path="/killersudoku" element={<KillerSudokuComponent />} />
            </Routes>
        </Router>
    );
};

export default AppRoutes;
