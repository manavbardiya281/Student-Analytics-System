import React from 'react';
import {
  Table,
  TableSortLabel,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
  Box,
  TablePagination,
  TextField,
  InputAdornment,
  useTheme, // Import useTheme
} from '@mui/material';
import SearchIcon from '@mui/icons-material/Search'; // Import SearchIcon
import { visuallyHidden } from '@mui/utils'; // Import visuallyHidden for accessibility

const StudentTable = ({ students, title = 'All Students' }) => {
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(10);
  const [orderBy, setOrderBy] = React.useState('name');
  const [order, setOrder] = React.useState('asc');
  const [searchTerm, setSearchTerm] = React.useState(''); // State for search term
  const theme = useTheme(); // Use theme for consistent colors

  const handleRequestSort = (property) => {
    const isAsc = orderBy === property && order === 'asc';
    setOrder(isAsc ? 'desc' : 'asc');
    setOrderBy(property);
  };

  const descendingComparator = (a, b, orderBy) => {
    if (b[orderBy] < a[orderBy]) return -1;
    if (b[orderBy] > a[orderBy]) return 1;
    return 0;
  };

  const getComparator = (order, orderBy) => {
    return order === 'desc'
      ? (a, b) => descendingComparator(a, b, orderBy)
      : (a, b) => -descendingComparator(a, b, orderBy);
  };

  const stableSort = (array, comparator) => {
    const stabilizedThis = array.map((el, index) => [el, index]);
    stabilizedThis.sort((a, b) => {
      const order = comparator(a[0], b[0]);
      if (order !== 0) return order;
      return a[1] - b[1];
    });
    return stabilizedThis.map((el) => el[0]);
  };

  // Filter students based on search term
  const filteredStudents = students.filter(student =>
    student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.branch.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleChangePage = (event, newPage) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const sortedStudents = stableSort(filteredStudents, getComparator(order, orderBy));
  const visibleStudents = sortedStudents.slice(
    page * rowsPerPage,
    page * rowsPerPage + rowsPerPage
  );

  return (
    <TableContainer component={Paper} elevation={2} sx={{ mb: 4, borderRadius: 2, overflow: 'hidden' }}>
      <Box sx={{ p: 2, backgroundColor: '#fafafa', borderBottom: '1px solid #eee' }}>
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
          {title} ({students.length})
        </Typography>
        <TextField
          variant="outlined"
          size="small"
          placeholder="Search students..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
          }}
          sx={{ mt: 2, width: '100%', maxWidth: 300 }}
        />
      </Box>
      <Table sx={{ minWidth: 650 }} aria-label="student analytics table">
        <TableHead sx={{ backgroundColor: '#f5f5f5' }}>
          <TableRow>
            {/* Table Headers with Sorting */}
            {[
              { id: 'name', label: 'Name' }, { id: 'branch', label: 'Branch' }, { id: 'year', label: 'Year' },
              { id: 'studyHours', label: 'Study Hours' }, { id: 'riskScore', label: 'Risk Score' },
              { id: 'productivityScore', label: 'Productivity' }, { id: 'addictionScore', label: 'Addiction' },
            ].map((headCell) => (
              <TableCell
                key={headCell.id}
                sortDirection={orderBy === headCell.id ? order : false}
                sx={{ fontWeight: 'bold' }}
              >
                <TableSortLabel
                  active={orderBy === headCell.id}
                  direction={orderBy === headCell.id ? order : 'asc'}
                  onClick={() => handleRequestSort(headCell.id)}
                >
                  {headCell.label}
                  {orderBy === headCell.id ? (
                    <Box component="span" sx={visuallyHidden}>
                      {order === 'desc' ? 'sorted descending' : 'sorted ascending'}
                    </Box>
                  ) : null}
                </TableSortLabel>
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {students.length === 0 ? (
            <TableRow>
              <TableCell colSpan={7} align="center" sx={{ py: 3 }}>No data available</TableCell>
            </TableRow>
          ) : (
            visibleStudents.map((student) => (
              <TableRow key={student.id || Math.random()} hover>
                <TableCell sx={{ fontWeight: 500 }}>{student.name}</TableCell>
                <TableCell>{student.branch}</TableCell>
                <TableCell>{student.year}</TableCell>
                <TableCell>{student.studyHours} hrs</TableCell>
                <TableCell>
                  <Chip 
                    label={student.riskScore?.toFixed(2)} 
                    color={student.riskScore > 5 ? "error" : "success"} // Use theme colors
                    variant="outlined"
                    size="small"
                    sx={{ fontWeight: 'bold' }}
                  />
                </TableCell>
                <TableCell>{student.productivityScore?.toFixed(2)}</TableCell>
                <TableCell>{student.addictionScore?.toFixed(2)}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
      <TablePagination
        rowsPerPageOptions={[5, 10, 25]}
        component="div"
        count={filteredStudents.length} // Count based on filtered students
        rowsPerPage={rowsPerPage}
        page={page}
        onPageChange={handleChangePage}
        onRowsPerPageChange={handleChangeRowsPerPage}
      />
    </TableContainer>
  );
};

export default StudentTable;
