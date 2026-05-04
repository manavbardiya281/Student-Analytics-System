import React from 'react';
import {
  Typography,
  Box,
  Stack,
  Button,
  Paper,
  Grid
} from '@mui/material';
import DashboardCharts from './components/DashboardCharts';
import StudentTable from './components/StudentTable';

function DashboardLayout({ allStudents, highRiskStudents, fetchData }) {
  // Generate dynamic insights
  const totalStudents = allStudents.length;
  const highRiskCount = highRiskStudents.length;
  const riskPercentage = totalStudents > 0 ? ((highRiskCount / totalStudents) * 100).toFixed(1) : 0;
  
  const getInsightComment = () => {
    if (totalStudents === 0) return "No data available to analyze.";
    let comment = `Currently tracking ${totalStudents} students. `;
    if (riskPercentage > 20) {
      comment += `⚠️ High Alert: ${riskPercentage}% of the student population is flagged as High Risk. Immediate intervention recommended.`;
    } else {
      comment += `The current risk level is stable at ${riskPercentage}%.`;
    }
    return comment;
  };

  return (
    <Box>
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
        Analytics Command Center
      </Typography>
      
      <Paper sx={{ p: 3, mb: 4, bgcolor: '#e3f2fd', borderLeft: '6px solid #1976d2', borderRadius: 2 }}>
        <Typography variant="h6" color="primary" gutterBottom sx={{ fontWeight: 'bold' }}>
          Data Insights & Summary
        </Typography>
        <Typography variant="body1">
          {getInsightComment()}
        </Typography>
      </Paper>

      <Stack spacing={4}>
        <DashboardCharts allStudents={allStudents} highRiskStudents={highRiskStudents} />
        <StudentTable students={highRiskStudents} title="High Risk Students" />
        <StudentTable students={allStudents} title="All Students" />
        <Button variant="contained" color="success" onClick={fetchData} sx={{ alignSelf: 'flex-start', px: 4 }}>
          Refresh Data
        </Button>
      </Stack>
    </Box>
  );
}

export default DashboardLayout;