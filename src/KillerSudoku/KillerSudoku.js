import React from "react";

function KillerSudoku({ puzzle }) {
    // Create an empty 9x9 grid
    const grid = [];

    // Fill the grid with zeroes
    for (let i = 0; i < 9; i++) {
        grid[i] = [];
        for (let j = 0; j < 9; j++) {
            grid[i][j] = 0;
        }
    }

    puzzle.forEach((cage) => {
        cage.cells.forEach((cell) => {
            grid[cell[0]][cell[1]] = (
                <td key={`${cell[0]}-${cell[1]}`} style={{ backgroundColor: cage.color }}>
                    <div style={{ position: "relative", width: "100%", height: "100%" }}>
                        <div style={{ position: "absolute", top: "0", left: "0", fontSize: "0.6em" }}>
                            {cage.sum || ""}
                        </div>
                        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}>
                            {""}
                        </div>
                    </div>
                </td>
            );
        });
    });

    return (
        <table className="killerSudoku">
            <tbody>
                {grid.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {row.map((cell, colIndex) => cell || <td key={`${rowIndex}-${colIndex}`}></td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default KillerSudoku;
