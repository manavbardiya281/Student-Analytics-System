import React from 'react';
import { Box, Typography, Container, Paper, Button, Stack } from '@mui/material';
import { Link } from 'react-router-dom';
import StudentTable from './StudentTable';
import PersonAddIcon from '@mui/icons-material/PersonAdd';

function StudentsPage({ allStudents }) {
  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
      }}
    >
      <Stack spacing={3}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
            Student Directory
          </Typography>
          <Button variant="contained" startIcon={<PersonAddIcon />} component={Link} to="/add">
            Register New Student
          </Button>
        </Box>
        
        <StudentTable students={allStudents} title="Full Enrollment List" />
      </Stack>
    </Box>
  );
}

export default StudentsPage;