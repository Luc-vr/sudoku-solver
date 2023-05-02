import React from "react";

function Sudoku({ puzzle }) {
  return (
    <table className="sudoku">
      <tbody>
        {puzzle.map((row, rowIndex) => (
          <tr key={rowIndex}>
            {row.map((value, colIndex) => (
              <td key={colIndex}>{value || ""}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default Sudoku;
