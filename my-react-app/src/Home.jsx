import React from 'react';
import { Box, Typography, Container } from '@mui/material';

function Home() {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
      }}
    >
      <Typography variant="h4" component="h1" gutterBottom>Welcome to Student Analytics System!</Typography>
      <Typography variant="body1">Navigate to the Dashboard to see your analytics.</Typography>
    </Box>
  );
}

export default Home;