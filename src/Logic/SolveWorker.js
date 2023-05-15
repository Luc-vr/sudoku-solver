import { solveKillerSudokuBacktracking } from "./Solver";

self.onmessage = (event) => {
  const { puzzle, orderedCages } = event.data;
  const solved = solveKillerSudokuBacktracking(puzzle, orderedCages);
  self.postMessage({ solved });
};
