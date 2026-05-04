import { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import AddStudentForm from './components/AddStudentForm';
import StudentTable from './components/StudentTable';
import DashboardLayout from './Dashboard';
import NotFound from './NotFound';
import StudentsPage from './components/StudentsPage'; // Import new pages
import ReportsPage from './components/ReportsPage';
import SettingsPage from './components/SettingsPage';
import DashboardIcon from '@mui/icons-material/Dashboard';
import PeopleIcon from '@mui/icons-material/People';
import BarChartIcon from '@mui/icons-material/BarChart';
import SettingsIcon from '@mui/icons-material/Settings';
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Container,
  CircularProgress,
  Alert,
  Stack,
  CssBaseline,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Divider,
} from '@mui/material';
import { studentApi } from './services/api';
import './App.css';

const drawerWidth = 240;

function App() {
  const [allStudents, setAllStudents] = useState([]);
  const [highRiskStudents, setHighRiskStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const location = useLocation();

  const fetchData = async () => {
    try {
      setLoading(true);
      const [allRes, highRiskRes] = await Promise.all([
        studentApi.getAll(),
        studentApi.getHighRisk()
      ]);
      setAllStudents(allRes.data);
      setHighRiskStudents(highRiskRes.data);
    } catch (err) {
      setError('Failed to fetch data. Ensure backend is running on port 8080.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleStudentAdded = () => {
    fetchData();
  };

  if (loading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <CircularProgress />
        <Typography variant="h6" sx={{ ml: 2 }}>Loading Dashboard...</Typography>
      </Box>
    );
  }

  if (error) {
    return (
      <Box sx={{ display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        <Alert severity="error" sx={{ mb: 2 }}>
          <Typography variant="h6">{error}</Typography>
        </Alert>
        <Button variant="contained" onClick={fetchData}>Retry</Button>
      </Box>
    );
  }

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh', backgroundColor: '#f4f6f8' }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1 }}>
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            🎓 Student Analytics Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box' },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: 'auto' }}>
          <List>
            {[
              { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
              { text: 'Students', icon: <PeopleIcon />, path: '/students' },
              { text: 'Reports', icon: <BarChartIcon />, path: '/reports' },
            ].map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton 
                  component={Link} 
                  to={item.path}
                  selected={location.pathname === item.path}
                >
                  <ListItemIcon>{item.icon}</ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>
          <Divider />
          <List>
            <ListItem disablePadding>
              <ListItemButton 
                component={Link} 
                to="/settings"
                selected={location.pathname === '/settings'}
              >
                <ListItemIcon><SettingsIcon /></ListItemIcon>
                <ListItemText primary="Settings" />
              </ListItemButton>
            </ListItem>
          </List>
        </Box>
      </Drawer>

      <Box
  component="main"
  sx={{
    flexGrow: 1,
    width: `calc(100% - ${drawerWidth}px)`,
    minWidth: 0,
    overflowX: "hidden",
    backgroundColor: "#f4f6f8",
  }}
>
        <Toolbar />
        <Box
  sx={{
    width: "100%",
    maxWidth: "100%",
    px: 3,
    py: 4,
    overflowX: "hidden",
  }}
>
        <Routes>
          <Route
            path="/"
            element={<DashboardLayout 
              allStudents={allStudents}
              highRiskStudents={highRiskStudents}
              fetchData={fetchData}
            />}
          />
          <Route
            path="/students" element={<StudentsPage allStudents={allStudents} />}
          />
          <Route
            path="/reports" element={<ReportsPage allStudents={allStudents} />}
          />
          <Route
            path="/settings" element={<SettingsPage fetchData={fetchData} />}
          />
          <Route
            path="/add"
            element={
              <Stack spacing={2}>
                <AddStudentForm onStudentAdded={handleStudentAdded} />
                <Button variant="outlined" onClick={() => window.history.back()} sx={{ alignSelf: 'flex-start' }}>
                  Back to Dashboard
                </Button>
              </Stack>
            }
          />
          <Route path="*" element={<NotFound />} // Catch-all for 404
          />
        </Routes>
      </Box>
      </Box>
    </Box>
  );
}

export default App;
