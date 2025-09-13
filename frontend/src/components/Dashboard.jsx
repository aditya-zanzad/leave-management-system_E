import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './Dashboard.css';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [leaveStats, setLeaveStats] = useState({
    pending: 0,
    approved: 0,
    rejected: 0,
    available: {
      vacation: 0,
      sick: 0,
      other: 0
    }
  });
  const [recentRequests, setRecentRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from localStorage
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(userData);
    fetchDashboardData(userData._id);
  }, [navigate]);

  const fetchDashboardData = async (userId) => {
    try {
      setLoading(true);
      // Fetch leave balance
      const balanceResponse = await fetch(`http://localhost:5000/api/leavebalance/${userId}`);
      if (balanceResponse.ok) {
        const balanceData = await balanceResponse.json();
        if (balanceData.balance) {
          setLeaveStats(prev => ({
            ...prev,
            available: {
              vacation: balanceData.balance.vacationDays || 0,
              sick: balanceData.balance.sickDays || 0,
              other: balanceData.balance.otherDays || 0
            }
          }));
        }
      }

      // Fetch recent requests
      const requestsResponse = await fetch('http://localhost:5000/api/leave/requests');
      if (requestsResponse.ok) {
        const requestsData = await requestsResponse.json();
        if (requestsData.requests && Array.isArray(requestsData.requests)) {
          // Filter to show only current user's requests
          const userRequests = requestsData.requests.filter(
            request => request.email === userData.email
          );
          setRecentRequests(userRequests.slice(0, 5)); // Show only 5 most recent
          
          // Calculate stats
          const pending = userRequests.filter(req => req.status === 'pending').length;
          const approved = userRequests.filter(req => req.status === 'approved').length;
          const rejected = userRequests.filter(req => req.status === 'rejected').length;
          
          setLeaveStats(prev => ({
            ...prev,
            pending,
            approved,
            rejected
          }));
        }
      }
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const handleNavigation = (path) => {
    navigate(path);
  };

  const formatDate = (dateString) => {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString(undefined, options);
  };

  const getStatusClass = (status) => {
    switch (status) {
      case 'approved': return 'status-approved';
      case 'pending': return 'status-pending';
      case 'rejected': return 'status-rejected';
      default: return '';
    }
  };

  if (!user) {
    return (
      <div className="dashboard-loading">
        <div className="loading-spinner"></div>
        <p>Loading your dashboard...</p>
      </div>
    );
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div className="header-content">
          <h1>Leave Management System</h1>
          <div className="user-info">
            <div className="user-welcome">
              <span className="welcome-text">Welcome,</span>
              <span className="user-name">{user.name}</span>
            </div>
            <button onClick={handleLogout} className="logout-btn">
              <i className="fas fa-sign-out-alt"></i> Logout
            </button>
          </div>
        </div>
      </header>

      <div className="dashboard-content">
        <div className="dashboard-sidebar">
          <div className="sidebar-section">
            <h3>Navigation</h3>
            <ul>
              <li>
                <button 
                  onClick={() => handleNavigation('/request-leave')}
                  className="nav-btn"
                >
                  <i className="fas fa-plus-circle"></i> Request Leave
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/leave-balance')}
                  className="nav-btn"
                >
                  <i className="fas fa-chart-pie"></i> Leave Balance
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/manage-calendar')}
                  className="nav-btn"
                >
                  <i className="fas fa-calendar"></i> View Calendar
                </button>
              </li>
              <li>
                <button 
                  onClick={() => handleNavigation('/leave-history')}
                  className="nav-btn"
                >
                  <i className="fas fa-history"></i> Leave History
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="dashboard-main">
          <div className="welcome-banner">
            <h2>Welcome back, {user.name}!</h2>
            <p>Here's your leave management overview</p>
          </div>

          {loading ? (
            <div className="dashboard-loading">
              <div className="loading-spinner"></div>
              <p>Loading your data...</p>
            </div>
          ) : (
            <>
              <div className="stats-cards">
                <div className="stat-card vacation">
                  <div className="card-icon">
                    <i className="fas fa-umbrella-beach"></i>
                  </div>
                  <div className="card-content">
                    <h3>Vacation Days</h3>
                    <div className="stat-number">{leaveStats.available.vacation}</div>
                    <p>Available</p>
                  </div>
                </div>

                <div className="stat-card sick">
                  <div className="card-icon">
                    <i className="fas fa-heartbeat"></i>
                  </div>
                  <div className="card-content">
                    <h3>Sick Days</h3>
                    <div className="stat-number">{leaveStats.available.sick}</div>
                    <p>Available</p>
                  </div>
                </div>

                <div className="stat-card pending">
                  <div className="card-icon">
                    <i className="fas fa-clock"></i>
                  </div>
                  <div className="card-content">
                    <h3>Pending Requests</h3>
                    <div className="stat-number">{leaveStats.pending}</div>
                    <p>Awaiting approval</p>
                  </div>
                </div>

                <div className="stat-card other">
                  <div className="card-icon">
                    <i className="fas fa-calendar-alt"></i>
                  </div>
                  <div className="card-content">
                    <h3>Other Leave</h3>
                    <div className="stat-number">{leaveStats.available.other}</div>
                    <p>Available</p>
                  </div>
                </div>
              </div>

              <div className="recent-requests-section">
                <div className="section-header">
                  <h3>Recent Leave Requests</h3>
                  <button 
                    onClick={() => handleNavigation('/leave-history')}
                    className="view-all-btn"
                  >
                    View All
                  </button>
                </div>
                
                {recentRequests.length === 0 ? (
                  <div className="empty-state">
                    <i className="fas fa-inbox"></i>
                    <p>No leave requests yet</p>
                    <button 
                      onClick={() => handleNavigation('/request-leave')}
                      className="cta-button"
                    >
                      Request Your First Leave
                    </button>
                  </div>
                ) : (
                  <div className="requests-list">
                    {recentRequests.map(request => (
                      <div key={request._id} className="request-item">
                        <div className="request-type">
                          <i className={`fas ${
                            request.leaveType === 'vacation' ? 'fa-umbrella-beach' : 
                            request.leaveType === 'sick' ? 'fa-heartbeat' : 'fa-calendar-alt'
                          }`}></i>
                          {request.leaveType}
                        </div>
                        <div className="request-dates">
                          {formatDate(request.startDate)} - {formatDate(request.endDate)}
                        </div>
                        <div className={`request-status ${getStatusClass(request.status)}`}>
                          <span className="status-dot"></span>
                          {request.status}
                        </div>
                        <div className="request-reason">{request.reason}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              <div className="quick-actions">
                <h3>Quick Actions</h3>
                <div className="action-buttons">
                  <button 
                    onClick={() => handleNavigation('/request-leave')}
                    className="action-btn primary"
                  >
                    <i className="fas fa-plus"></i> Request New Leave
                  </button>
                  <button 
                    onClick={() => handleNavigation('/manage-calendar')}
                    className="action-btn secondary"
                  >
                    <i className="fas fa-calendar"></i> View Calendar
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;