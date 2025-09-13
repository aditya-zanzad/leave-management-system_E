import React, { useState, useEffect } from 'react';
import { 
  Box, CssBaseline, AppBar, Toolbar, Typography, Drawer, List, 
  ListItem, ListItemIcon, ListItemText, Divider, Grid, Paper, 
  Avatar, Table, TableBody, TableCell, TableContainer, TableHead, 
  TableRow, Chip, Button, Dialog, DialogTitle, DialogContent, 
  DialogActions, TextField, MenuItem, IconButton, Badge, Card,
  CardContent, Alert, Snackbar, CircularProgress
} from '@mui/material';
import {
  Dashboard as DashboardIcon,
  People as PeopleIcon,
  Assignment as AssignmentIcon,
  Settings as SettingsIcon,
  Notifications as NotificationsIcon,
  CheckCircle as ApproveIcon,
  Cancel as RejectIcon,
  Refresh as RefreshIcon,
  FilterList as FilterIcon,
  TrendingUp as TrendingUpIcon
} from '@mui/icons-material';
import AddHolidays from './Addholidays';
import Managecalendar from './Managecalendar';

const drawerWidth = 240;

const AdminDashboard = () => {
  const [activeView, setActiveView] = useState('dashboard');
  const [requests, setRequests] = useState([]);
  const [filteredRequests, setFilteredRequests] = useState([]);
  const [statusFilter, setStatusFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionDialogOpen, setActionDialogOpen] = useState(false);
  const [comment, setComment] = useState('');
  const [loading, setLoading] = useState(true);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' });
  const [stats, setStats] = useState({
    total: 0,
    pending: 0,
    approved: 0,
    rejected: 0
  });

  // Fetch leave requests from API
  const fetchRequests = async () => {
    setLoading(true);
    try {
      const response = await fetch('http://localhost:5000/api/leave/requests');
      const data = await response.json();
      setRequests(data.requests || []);
      
      // Calculate stats
      const total = data.requests.length;
      const pending = data.requests.filter(req => req.status === 'pending').length;
      const approved = data.requests.filter(req => req.status === 'approved').length;
      const rejected = data.requests.filter(req => req.status === 'rejected').length;
      
      setStats({ total, pending, approved, rejected });
    } catch (error) {
      console.error('Error fetching leave requests:', error);
      setSnackbar({ open: true, message: 'Error fetching requests', severity: 'error' });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchRequests();
  }, []);

  // Update decision for a leave request
  const updateDecision = async (requestId, decision, managerComment) => {
    try {
      const response = await fetch(`http://localhost:5000/api/leave/${requestId}/decision`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ 
          decision, 
          comments: managerComment 
        }),
      });
      
      if (response.ok) {
        const result = await response.json();
        setSnackbar({ open: true, message: `Request ${decision} successfully`, severity: 'success' });
        
        // Update the request in state
        setRequests(prevRequests => 
          prevRequests.map(req => 
            req._id === requestId 
              ? { ...req, status: decision, managerComment } 
              : req
          )
        );
        
        return true;
      } else {
        throw new Error('Failed to update decision');
      }
    } catch (error) {
      console.error('Error updating decision:', error);
      setSnackbar({ open: true, message: 'Error updating decision', severity: 'error' });
      return false;
    }
  };

  const handleFilterChange = () => {
    let filtered = requests;
    
    if (statusFilter !== 'all') {
      filtered = filtered.filter(req => req.status === statusFilter);
    }
    
    if (typeFilter !== 'all') {
      filtered = filtered.filter(req => req.leaveType === typeFilter);
    }
    
    setFilteredRequests(filtered);
  };

  useEffect(() => {
    handleFilterChange();
  }, [statusFilter, typeFilter, requests]);

  const handleApprove = (request) => {
    setSelectedRequest(request);
    setComment(request.managerComment || '');
    setActionDialogOpen(true);
  };

  const handleReject = (request) => {
    setSelectedRequest(request);
    setComment(request.managerComment || '');
    setActionDialogOpen(true);
  };

  const confirmAction = async (action) => {
    const success = await updateDecision(selectedRequest._id, action, comment);
    
    if (success) {
      setActionDialogOpen(false);
      setComment('');
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'success';
      case 'rejected': return 'error';
      default: return 'warning';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <ApproveIcon />;
      case 'rejected': return <RejectIcon />;
      default: return <NotificationsIcon />;
    }
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const calculateDays = (startDate, endDate) => {
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24)) + 1; // +1 to include both start and end days
  };

  const renderDashboard = () => (
    <>
      <Typography variant="h4" gutterBottom>
        Welcome back, Admin!
      </Typography>

      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'primary.main', mr: 2 }}>
              <AssignmentIcon />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" color="textSecondary">
                Total Requests
              </Typography>
              <Typography variant="h4">{stats.total}</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'warning.main', mr: 2 }}>
              <NotificationsIcon />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" color="textSecondary">
                Pending
              </Typography>
              <Typography variant="h4">{stats.pending}</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'success.main', mr: 2 }}>
              <ApproveIcon />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" color="textSecondary">
                Approved
              </Typography>
              <Typography variant="h4">{stats.approved}</Typography>
            </Box>
          </Paper>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Paper elevation={3} sx={{ p: 2, display: 'flex', alignItems: 'center' }}>
            <Avatar sx={{ bgcolor: 'error.main', mr: 2 }}>
              <RejectIcon />
            </Avatar>
            <Box>
              <Typography variant="subtitle1" color="textSecondary">
                Rejected
              </Typography>
              <Typography variant="h4">{stats.rejected}</Typography>
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* Recent Requests Preview */}
      <Box sx={{ mt: 4 }}>
        <Typography variant="h6" gutterBottom>
          Recent Leave Requests
        </Typography>
        <Paper sx={{ p: 2 }}>
          {loading ? (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
              <CircularProgress />
            </Box>
          ) : requests.slice(0, 3).map((request) => (
            <Box key={request._id} sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, p: 1, bgcolor: '#f9f9f9', borderRadius: 1 }}>
              <Box>
                <Typography variant="subtitle2">{request.name}</Typography>
                <Typography variant="body2" color="textSecondary">
                  {request.leaveType} • {formatDate(request.startDate)} to {formatDate(request.endDate)}
                </Typography>
              </Box>
              <Chip 
                icon={getStatusIcon(request.status)}
                label={request.status} 
                color={getStatusColor(request.status)}
                variant={request.status === 'pending' ? 'outlined' : 'filled'}
                size="small"
              />
            </Box>
          ))}
          {requests.length === 0 && !loading && (
            <Typography color="textSecondary" align="center" sx={{ p: 2 }}>
              No leave requests found
            </Typography>
          )}
          {requests.length > 3 && (
            <Button 
              fullWidth 
              onClick={() => setActiveView('leave-requests')}
              sx={{ mt: 1 }}
            >
              View All Requests
            </Button>
          )}
        </Paper>
      </Box>
    </>
  );

  const renderAddHolidays = () => (
      <>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
          <Typography variant="h4">
            Add Holidays
          </Typography>
        </Box>
        <AddHolidays/>
      </>   
  )

  const renderLeaveRequests = () => (
    <>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4">
          Leave Requests
        </Typography>
        <Box>
          <IconButton onClick={fetchRequests} disabled={loading}>
            <RefreshIcon />
          </IconButton>
        </Box>
      </Box>

      {/* Filters */}
      <Paper sx={{ p: 2, mb: 3 }}>
        <Grid container spacing={2}>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <MenuItem value="all">All Statuses</MenuItem>
              <MenuItem value="pending">Pending</MenuItem>
              <MenuItem value="approved">Approved</MenuItem>
              <MenuItem value="rejected">Rejected</MenuItem>
            </TextField>
          </Grid>
          <Grid item xs={12} sm={6} md={3}>
            <TextField
              select
              fullWidth
              label="Leave Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
            >
              <MenuItem value="all">All Types</MenuItem>
              <MenuItem value="vacation">Vacation</MenuItem>
              <MenuItem value="sick">Sick</MenuItem>
              <MenuItem value="other">Other</MenuItem>
            </TextField>
          </Grid>
        </Grid>
      </Paper>

      {/* Requests Table */}
      {loading ? (
        <Box sx={{ display: 'flex', justifyContent: 'center', p: 3 }}>
          <CircularProgress />
        </Box>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Employee</TableCell>
                <TableCell>Leave Type</TableCell>
                <TableCell>Dates</TableCell>
                <TableCell>Duration</TableCell>
                <TableCell>Reason</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {filteredRequests.map((request) => (
                <TableRow key={request._id}>
                  <TableCell>
                    <Box>
                      <Typography variant="subtitle2">{request.name}</Typography>
                      <Typography variant="body2" color="textSecondary">{request.email}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip 
                      label={request.leaveType} 
                      variant="outlined"
                      color="primary"
                      size="small"
                    />
                  </TableCell>
                  <TableCell>
                    <Box>
                      <Typography variant="body2">
                        {formatDate(request.startDate)} to {formatDate(request.endDate)}
                      </Typography>
                      <Typography variant="caption" color="textSecondary">
                        Submitted: {formatDate(request.createdAt)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>{calculateDays(request.startDate, request.endDate)} day(s)</TableCell>
                  <TableCell>{request.reason}</TableCell>
                  <TableCell>
                    <Chip 
                      icon={getStatusIcon(request.status)}
                      label={request.status} 
                      color={getStatusColor(request.status)}
                      variant={request.status === 'pending' ? 'outlined' : 'filled'}
                    />
                  </TableCell>
                  <TableCell>
                    {request.status === 'pending' && (
                      <Box>
                        <Button
                          startIcon={<ApproveIcon />}
                          color="success"
                          size="small"
                          onClick={() => handleApprove(request)}
                          sx={{ mr: 1, mb: 1 }}
                        >
                          Approve
                        </Button>
                        <Button
                          startIcon={<RejectIcon />}
                          color="error"
                          size="small"
                          onClick={() => handleReject(request)}
                        >
                          Reject
                        </Button>
                      </Box>
                    )}
                    {request.status !== 'pending' && (
                      <Typography variant="caption" color="textSecondary">
                        Processed
                        {request.managerComment && (
                          <Box component="span" title={request.managerComment}> 💬</Box>
                        )}
                      </Typography>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          {filteredRequests.length === 0 && !loading && (
            <Box sx={{ p: 3, textAlign: 'center' }}>
              <Typography color="textSecondary">
                No leave requests match your filters
              </Typography>
            </Box>
          )}
        </TableContainer>
      )}

      {/* Action Confirmation Dialog */}
      <Dialog open={actionDialogOpen} onClose={() => setActionDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedRequest && `Process Leave Request for ${selectedRequest.name}`}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <Typography variant="body2">
              <strong>Dates:</strong> {selectedRequest && formatDate(selectedRequest.startDate)} to {selectedRequest && formatDate(selectedRequest.endDate)}
            </Typography>
            <Typography variant="body2" sx={{ mt: 1 }}>
              <strong>Reason:</strong> {selectedRequest && selectedRequest.reason}
            </Typography>
            
            <TextField
              fullWidth
              multiline
              rows={3}
              label="Manager Comments"
              value={comment}
              onChange={(e) => setComment(e.target.value)}
              sx={{ mt: 2 }}
              placeholder="Add comments about your decision (optional)"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setActionDialogOpen(false)}>Cancel</Button>
          <Button 
            onClick={() => confirmAction('approved')} 
            color="success"
            variant="contained"
            startIcon={<ApproveIcon />}
          >
            Approve
          </Button>
          <Button 
            onClick={() => confirmAction('rejected')} 
            color="error"
            variant="outlined"
            startIcon={<RejectIcon />}
          >
            Reject
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );

  const renderManageCalendar = () => (
    <>
      <Typography variant="h4" gutterBottom>
        Manage Calendar
      </Typography>
      <Managecalendar />
    </>   
  )

  return (
    <Box sx={{ display: 'flex' }}>
      <CssBaseline />

      {/* Top App Bar */}
      <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, backgroundColor: '#1976d2' }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Admin Dashboard
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <IconButton color="inherit">
            <Badge badgeContent={stats.pending} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>
        </Toolbar>
      </AppBar>

      {/* Sidebar Drawer */}
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: { width: drawerWidth, boxSizing: 'border-box', backgroundColor: '#f5f5f5' },
        }}
      >
        <Toolbar />
        <Divider />
        <List>
          {[
            { text: 'Dashboard', icon: <DashboardIcon />, view: 'dashboard' },
            { text: 'Leave Requests', icon: <AssignmentIcon />, view: 'leave-requests', badge: stats.pending },
            { text: 'Manage clanedar', icon: <PeopleIcon />, view: 'manage-calendar' },
            { text: 'add holidays' , icon: <SettingsIcon />, view: 'add-holidays' }
          ].map((item) => (
            <ListItem 
              button 
              key={item.text}
              selected={activeView === item.view}
              onClick={() => setActiveView(item.view)}
            >
              <ListItemIcon>
                {item.badge > 0 ? (
                  <Badge badgeContent={item.badge} color="error">
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItem>
          ))}
        </List>
      </Drawer>

      {/* Main Content */}
      <Box component="main" sx={{ flexGrow: 1, bgcolor: '#eaeff1', p: 3, minHeight: '100vh' }}>
        <Toolbar />
        {activeView === 'dashboard' && renderDashboard()}
        {activeView === 'leave-requests' && renderLeaveRequests()}
        {activeView === 'add-holidays' && renderAddHolidays()}
        {activeView === 'users' && (
          <Typography variant="h4">User Management - Coming Soon</Typography>
        )}
        {activeView === 'settings' && (
          <Typography variant="h4">Settings - Coming Soon</Typography>
        )}
        {activeView === 'add-holidays' && (
          <Typography variant="h4">Settings - Coming Soon</Typography>
        )}
        {activeView === 'manage-calendar' && renderManageCalendar()}
      </Box>

      {/* Snackbar for notifications */}
      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar({ ...snackbar, open: false })}
      >
        <Alert 
          onClose={() => setSnackbar({ ...snackbar, open: false })} 
          severity={snackbar.severity}
          sx={{ width: '100%' }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Box>
  );
};

export default AdminDashboard;