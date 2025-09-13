import React, { useState, useEffect } from 'react';
import { Box, Paper, Typography, TextField, Button, Grid, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Chip, IconButton, Alert, Snackbar, MenuItem } from '@mui/material';
import { DatePicker, LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterDateFns } from '@mui/x-date-pickers/AdapterDateFns';
import { Add as AddIcon, Refresh as RefreshIcon } from '@mui/icons-material';

const AddHolidays = () => {
  const [holidayForm, setHolidayForm] = useState({
    name: '',
    date: null,
    type: 'public'
  });
  const [leaveForm, setLeaveForm] = useState({
    userId: '',
    vacationDays: 12,
    sickDays: 10,
    otherDays: 5
  });
  const [users, setUsers] = useState([]);
  const [holidays, setHolidays] = useState([]);
  const [leaveBalances, setLeaveBalances] = useState([]);
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });

  // Fetch users and existing holidays on component mount
  useEffect(() => {
    fetchUsers();
    fetchHolidays();
    fetchLeaveBalances();
  }, []);

  const fetchUsers = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/leavebalance/users');
      const data = await response.json();
      setUsers(data.users || []);
    } catch (error) {
      console.error('Error fetching users:', error);
      showSnackbar('Error fetching users', 'error');
    }
  };

  const fetchHolidays = async () => {
    try {
      // Mock data for demonstration
      const mockHolidays = [
        { id: 1, name: 'New Year', date: '2023-01-01', type: 'public' },
        { id: 2, name: 'Independence Day', date: '2023-08-15', type: 'public' },
        { id: 3, name: 'Christmas', date: '2023-12-25', type: 'public' },
      ];
      setHolidays(mockHolidays);
    } catch (error) {
      console.error('Error fetching holidays:', error);
      showSnackbar('Error fetching holidays', 'error');
    }
  };

  const fetchLeaveBalances = async () => {
    try {
      const response = await fetch('http://localhost:5000/api/leavebalance/all-balenced');
      const data = await response.json();
      setLeaveBalances(data.balance || []);
    } catch (error) {
      console.error('Error fetching leave balances:', error);
      showSnackbar('Error fetching leave balances', 'error');
    }
  };

  const handleHolidaySubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Add the new holiday to the list
      const newHoliday = {
        id: holidays.length + 1,
        ...holidayForm,
        date: holidayForm.date.toISOString().split('T')[0]
      };
      
      setHolidays([...holidays, newHoliday]);
      setHolidayForm({ name: '', date: null, type: 'public' });
      showSnackbar('Holiday added successfully', 'success');
    } catch (error) {
      console.error('Error adding holiday:', error);
      showSnackbar('Error adding holiday', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleLeaveBalanceSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const response = await fetch('http://localhost:5000/api/leavebalance/add-or-update', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: leaveForm.userId,
          vacationDays: parseInt(leaveForm.vacationDays),
          sickDays: parseInt(leaveForm.sickDays),
          otherDays: parseInt(leaveForm.otherDays)
        }),
      });
      
      const data = await response.json();
      
      if (response.ok) {
        setLeaveForm({ userId: '', vacationDays: 12, sickDays: 10, otherDays: 5 });
        fetchLeaveBalances(); // Refresh the leave balances list
        showSnackbar('Leave balance updated successfully', 'success');
      } else {
        showSnackbar(data.message || 'Error updating leave balance', 'error');
      }
    } catch (error) {
      console.error('Error updating leave balance:', error);
      showSnackbar('Error updating leave balance', 'error');
    } finally {
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity) => {
    setSnackbar({ open: true, message, severity });
  };

  const handleCloseSnackbar = () => {
    setSnackbar({ ...snackbar, open: false });
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  return (
    <LocalizationProvider dateAdapter={AdapterDateFns}>
      <Box sx={{ p: 3, backgroundColor: '#f5f7f9', minHeight: '100vh' }}>
        <Grid container spacing={4}>
          {/* Add Holiday Section */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h5" gutterBottom sx={{ color: '#3498db', display: 'flex', alignItems: 'center' }}>
                <AddIcon sx={{ mr: 1 }} /> Add New Holiday
              </Typography>
              
              <Box component="form" onSubmit={handleHolidaySubmit} sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  label="Holiday Name"
                  value={holidayForm.name}
                  onChange={(e) => setHolidayForm({ ...holidayForm, name: e.target.value })}
                  margin="normal"
                  required
                />
                
                <DatePicker
                  label="Holiday Date"
                  value={holidayForm.date}
                  onChange={(newValue) => setHolidayForm({ ...holidayForm, date: newValue })}
                  renderInput={(params) => <TextField {...params} fullWidth margin="normal" required />}
                />
                
                <TextField
                  fullWidth
                  select
                  label="Holiday Type"
                  value={holidayForm.type}
                  onChange={(e) => setHolidayForm({ ...holidayForm, type: e.target.value })}
                  margin="normal"
                >
                  <MenuItem value="public">Public Holiday</MenuItem>
                  <MenuItem value="company">Company Holiday</MenuItem>
                  <MenuItem value="optional">Optional Holiday</MenuItem>
                </TextField>
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  fullWidth 
                  sx={{ mt: 2, py: 1.5 }}
                  disabled={loading || !holidayForm.name || !holidayForm.date}
                >
                  {loading ? 'Adding...' : 'Add Holiday'}
                </Button>
              </Box>
            </Paper>
          </Grid>
          
          {/* Manage Leave Balance Section */}
          <Grid item xs={12} md={6}>
            <Paper elevation={3} sx={{ p: 3, borderRadius: 2 }}>
              <Typography variant="h5" gutterBottom sx={{ color: '#3498db' }}>
                Manage Leave Balances
              </Typography>
              
              <Box component="form" onSubmit={handleLeaveBalanceSubmit} sx={{ mt: 2 }}>
                <TextField
                  fullWidth
                  select
                  label="Select Employee"
                  value={leaveForm.userId}
                  onChange={(e) => setLeaveForm({ ...leaveForm, userId: e.target.value })}
                  margin="normal"
                  required
                >
                  <MenuItem value="">Select an employee</MenuItem>
                  {users.map((user) => (
                    <MenuItem key={user._id} value={user._id}>
                      {user.name} - {user.email}
                    </MenuItem>
                  ))}
                </TextField>
                
                <Grid container spacing={2} sx={{ mt: 1 }}>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="Vacation Days"
                      type="number"
                      value={leaveForm.vacationDays}
                      onChange={(e) => setLeaveForm({ ...leaveForm, vacationDays: e.target.value })}
                      margin="normal"
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="Sick Days"
                      type="number"
                      value={leaveForm.sickDays}
                      onChange={(e) => setLeaveForm({ ...leaveForm, sickDays: e.target.value })}
                      margin="normal"
                      required
                    />
                  </Grid>
                  <Grid item xs={12} sm={4}>
                    <TextField
                      fullWidth
                      label="Other Days"
                      type="number"
                      value={leaveForm.otherDays}
                      onChange={(e) => setLeaveForm({ ...leaveForm, otherDays: e.target.value })}
                      margin="normal"
                      required
                    />
                  </Grid>
                </Grid>
                
                <Button 
                  type="submit" 
                  variant="contained" 
                  fullWidth 
                  sx={{ mt: 2, py: 1.5 }}
                  disabled={loading || !leaveForm.userId}
                >
                  {loading ? 'Updating...' : 'Update Leave Balance'}
                </Button>
              </Box>
            </Paper>
            
            {/* Leave Balances List */}
            <Paper elevation={3} sx={{ p: 3, borderRadius: 2, mt: 3 }}>
              <Typography variant="h6" gutterBottom sx={{ display: 'flex', alignItems: 'center' }}>
                Employee Leave Balances
                <IconButton size="small" onClick={fetchLeaveBalances} sx={{ ml: 1 }}>
                  <RefreshIcon />
                </IconButton>
              </Typography>
              
              {leaveBalances.length > 0 ? (
                <TableContainer>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Employee</TableCell>
                        <TableCell align="center">Vacation</TableCell>
                        <TableCell align="center">Sick</TableCell>
                        <TableCell align="center">Other</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {leaveBalances.map((balance) => (
                        <TableRow key={balance._id}>
                          <TableCell>
                            {balance.user?.name || 'Unknown User'}
                            <Typography variant="caption" display="block" color="textSecondary">
                              {balance.user?.email}
                            </Typography>
                          </TableCell>
                          <TableCell align="center">
                            <Chip 
                              label={balance.vacationDays} 
                              color="primary" 
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell align="center">
                            <Chip 
                              label={balance.sickDays} 
                              color="secondary" 
                              variant="outlined"
                            />
                          </TableCell>
                          <TableCell align="center">
                            <Chip 
                              label={balance.otherDays} 
                              color="default" 
                              variant="outlined"
                            />
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
              ) : (
                <Typography variant="body2" color="textSecondary" sx={{ textAlign: 'center', py: 2 }}>
                  No leave balances found
                </Typography>
              )}
            </Paper>
          </Grid>
        </Grid>
        
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={handleCloseSnackbar}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbar.severity} sx={{ width: '100%' }}>
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </LocalizationProvider>
  );
};

export default AddHolidays;