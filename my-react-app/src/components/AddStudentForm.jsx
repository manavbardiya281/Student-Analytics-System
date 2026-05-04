import { useState } from 'react';
import { studentApi } from '../services/api.js';
import { StudentFields } from '../types/student.js';
import { Box, TextField, Button, Typography, Paper, Grid } from '@mui/material';

const AddStudentForm = ({ onStudentAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    branch: '',
    year: '',
    studyHours: 0,
    screenTime: 0,
    sleepHours: 0,
    cgpa: 0,
    lateNightUsage: 0,
    backlog: 0,
    stressLevel: 0,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await studentApi.create(formData);
      onStudentAdded();
      setFormData({
        name: '',
        branch: '',
        year: '',
        studyHours: 0,
        screenTime: 0,
        sleepHours: 0,
        cgpa: 0,
        lateNightUsage: 0,
        backlog: 0,
        stressLevel: 0,
      });
    } catch (error) {
      console.error('Error adding student:', error);
      alert('Error adding student');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name.includes('Hours') || name.includes('cgpa') || name.includes('stressLevel') ? parseFloat(value) || 0 : parseInt(value) || 0
    }));
  };

  return (
    <Paper elevation={3} sx={{ p: 4, mt: 2, borderRadius: 2 }}>
      <Typography variant="h5" gutterBottom color="primary" sx={{ fontWeight: 'bold' }}>
        Add New Student
      </Typography>
      <Box component="form" onSubmit={handleSubmit} sx={{ mt: 3 }}>
        <Grid container spacing={3}>
          {StudentFields.slice(0, 10).map((field) => (
            <Grid item xs={12} sm={6} key={field}>
              <TextField
                fullWidth
                label={field.replace(/([A-Z])/g, ' $1').replace(/^./, (str) => str.toUpperCase())}
                name={field}
                value={formData[field]}
                onChange={handleChange}
                required={field === 'name'}
                type={field === 'name' || field === 'branch' ? 'text' : 'number'} // 'year' should be number
                variant="outlined"
                size="small"
              />
            </Grid>
          ))}
          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              color="success"
              fullWidth
              size="large"
              sx={{ mt: 2, py: 1.5, fontWeight: 'bold' }}
            >
              Register Student
            </Button>
          </Grid>
        </Grid>
      </Box>
    </Paper>
  );
};

export default AddStudentForm;
