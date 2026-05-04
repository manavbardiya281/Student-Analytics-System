import React from 'react';
import { Box, Typography, Container, Paper, Grid, Card, CardContent, Button } from '@mui/material';
import DownloadIcon from '@mui/icons-material/Download';

function ReportsPage({ allStudents }) {
  const total = allStudents.length;
  const avgCgpa = total > 0 ? (allStudents.reduce((sum, s) => sum + (s.cgpa || 0), 0) / total).toFixed(2) : 0;
  const avgRisk = total > 0 ? (allStudents.reduce((sum, s) => sum + (s.riskScore || 0), 0) / total).toFixed(2) : 0;

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
      }}
    >
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>Analytics Reports</Typography>
        <Button variant="outlined" startIcon={<DownloadIcon />}>Export CSV</Button>
      </Box>

      <Grid container spacing={3}>
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#f5f5f5' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>Average Academic Performance</Typography>
              <Typography variant="h3">{avgCgpa}</Typography>
              <Typography variant="body2" color="textSecondary">Current CGPA Mean</Typography>
            </CardContent>
          </Card>
        </Grid>
        
        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#f5f5f5' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>Average Risk Factor</Typography>
              <Typography variant="h3" color="error.main">{avgRisk}</Typography>
              <Typography variant="body2" color="textSecondary">Out of 10.0 scale</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12} md={4}>
          <Card sx={{ bgcolor: '#f5f5f5' }}>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>Total Records</Typography>
              <Typography variant="h3">{total}</Typography>
              <Typography variant="body2" color="textSecondary">Aggregated students</Typography>
            </CardContent>
          </Card>
        </Grid>

        <Grid item xs={12}>
          <Paper sx={{ p: 4, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom>Executive Summary</Typography>
            <Typography variant="body1" paragraph>
              This report provides a consolidated view of student behavior and performance metrics. 
              The current dataset indicates an average academic standing of {avgCgpa} CGPA. 
            </Typography>
            <Typography variant="body1">
              Proactive monitoring is advised for students with risk scores exceeding 7.0. Current trends show that branch-specific interventions may be required where study hours fall below the 4-hour daily threshold.
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default ReportsPage;