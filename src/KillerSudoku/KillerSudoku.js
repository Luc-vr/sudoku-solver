import React from "react";
import { generateEmptySudoku } from "../Logic/Generator";

function KillerSudoku({ puzzle, cages }) {
    const emptyGrid = generateEmptySudoku();

    cages.forEach((cage) => {
        cage.cells.forEach((cell) => {
            emptyGrid[cell[0]][cell[1]] = (
                <td key={`${cell[0]}-${cell[1]}`} style={{ backgroundColor: cage.color }}>
                    <div style={{ position: "relative", width: "100%", height: "100%" }}>
                        <div style={{ position: "absolute", top: "0", left: "0", fontSize: "0.6em" }}>
                            {cage.sum || ""}
                        </div>
                        <div
                            style={{ display: "flex", justifyContent: "center", alignItems: "center", height: "100%" }}
                        >
                            {puzzle[cell[0]][cell[1]] || ""}
                        </div>
                    </div>
                </td>
            );
        });
    });

    return (
        <table className="killerSudoku">
            <tbody>
                {emptyGrid.map((row, rowIndex) => (
                    <tr key={rowIndex}>
                        {row.map((cell, colIndex) => cell || <td key={`${rowIndex}-${colIndex}`}></td>)}
                    </tr>
                ))}
            </tbody>
        </table>
    );
}

export default KillerSudoku;
