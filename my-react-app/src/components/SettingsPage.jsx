import React, { useState } from 'react';
import { Box, Typography, Container, Paper, Switch, FormControlLabel, Divider, TextField, Button, Grid, Select, MenuItem, InputLabel, FormControl, Stack } from '@mui/material';
import SaveIcon from '@mui/icons-material/Save';
import RefreshIcon from '@mui/icons-material/Refresh';

function SettingsPage({ fetchData }) {
  const [darkMode, setDarkMode] = useState(false);
  const [refreshInterval, setRefreshInterval] = useState(30);

  return (
    <Box
      sx={{
        width: "100%",
        maxWidth: "100%",
        overflowX: "hidden",
      }}
    >
      <Typography variant="h4" gutterBottom sx={{ fontWeight: 'bold' }}>Settings</Typography>
      
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom color="primary">Display Preferences</Typography>
            <Divider sx={{ mb: 2 }} />
            <FormControlLabel
              control={<Switch checked={darkMode} onChange={(e) => setDarkMode(e.target.checked)} />}
              label="Enable Dark Mode (UI Only)"
            />
          </Paper>
        </Grid>

        <Grid item xs={12} md={6}>
          <Paper elevation={3} sx={{ p: 4, borderRadius: 2 }}>
            <Typography variant="h6" gutterBottom color="primary">System Configuration</Typography>
            <Divider sx={{ mb: 2 }} />
            <Stack spacing={3}>
              <TextField label="API Base URL" defaultValue="/api" fullWidth variant="outlined" size="small" />
              
              <FormControl fullWidth size="small">
                <InputLabel>Auto-Refresh Interval (Seconds)</InputLabel>
                <Select
                  value={refreshInterval}
                  label="Auto-Refresh Interval (Seconds)"
                  onChange={(e) => setRefreshInterval(e.target.value)}
                >
                  <MenuItem value={10}>10 Seconds</MenuItem>
                  <MenuItem value={30}>30 Seconds</MenuItem>
                  <MenuItem value={60}>1 Minute</MenuItem>
                </Select>
              </FormControl>

              <Button variant="outlined" startIcon={<RefreshIcon />} onClick={fetchData}>
                Test Connection / Sync Now
              </Button>
              
              <Button variant="contained" startIcon={<SaveIcon />} sx={{ mt: 2 }}>
                Save All Changes
              </Button>
            </Stack>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
}

export default SettingsPage;