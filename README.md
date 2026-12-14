# Sudoku Solver

A React app that generates and solves sudoku and killer sudoku puzzles with a backtracking algorithm. It shows how many tries the solver needed, so you can see how much each optimisation helps.

## Features

### Sudoku (`/sudoku`)

- **Generate** a random puzzle. The app first builds a full, valid grid and then removes cells; the difficulty rating (½ to 5 stars) sets how many: `(rating + 1) × 10`.
- **Solve** the puzzle with plain backtracking: take the first empty cell, try 1 to 9, and backtrack when no value fits.
- See the number of **tries** the solver needed. If the puzzle has no solution, an error message appears.

### Killer sudoku (`/killersudoku`)

- **Generate** a random killer sudoku: a solved grid is split into coloured cages, each showing the sum of its cells. A slider sets the maximum cage size (2 to 9).
- **Solve** it with backtracking cage by cage. Three switches turn optimisations on or off so you can compare the number of tries:
  - **Use min/max values**: only try values that can still reach the cage sum. A cage of 2 cells with sum 4 only tries 1 to 3.
  - **Sort cages small to large**: solve small cages first, because they have the fewest options.
  - **Start with filled single cages**: a cage of one cell is its own sum, so fill those in before searching.

## Getting started

You need [Node.js](https://nodejs.org/) (LTS).

```sh
npm install
npm start
```

The app opens at [http://localhost:3000](http://localhost:3000). Choose *Sudoku* or *Killer Sudoku* on the start page.

| Command | What it does |
|---|---|
| `npm start` | Runs the development server with hot reload |
| `npm run build` | Builds a production version in `build/` |

## Project structure

```
src/
├── App.js                  Start page: choose a variant
├── AppRoutes.js            Routes for /, /sudoku and /killersudoku
├── Logic/
│   ├── Generator.js        Builds solved grids, puzzles and killer cages
│   ├── Solver.js           Backtracking solvers for both variants
│   ├── ConstraintChecker.js Row, column, 3×3 box and cage rules
│   └── SolveWorker.js      Web Worker for the killer solver (not used yet)
├── Sudoku/                 Page and grid for normal sudoku
└── KillerSudoku/           Page and grid for killer sudoku
```

The puzzle logic in `src/Logic/` is plain JavaScript without React, so the components only call it and show the result.

## Tech stack

- [React 18](https://react.dev/), set up with [Create React App](https://create-react-app.dev/)
- [MUI](https://mui.com/) for the buttons, sliders and switches
- [React Router](https://reactrouter.com/) for the pages

## Known limitations

- **Generated puzzles may have more than one solution.** The generator removes random cells and does not check that the solution stays unique.
- **The killer solver runs on the main thread.** With large cages or optimisations switched off, solving can take a long time and the page freezes until it is done. `SolveWorker.js` is a start for moving this to a Web Worker.
