import React from "react";
import { Box, Button, Container, Typography } from "@mui/material";

function App() {
  return (
    <Container
      sx={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        height: "100vh",
      }}
    >
       <Box sx={{ textAlign: 'center', my: 4 }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Choose variant</Typography>
        <Box sx={{ display: 'flex', justifyContent: 'center' }}>
          <Button href="/sudoku" variant="contained" size="large" sx={{ m: 1 }}>Sudoku</Button>
          <Button href="/killersudoku" variant="contained" size="large" sx={{ m: 1 }}>Killer Sudoku</Button>
        </Box>
      </Box>
    </Container>
  );
}

export default App;
