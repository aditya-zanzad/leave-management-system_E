
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import './LeavePage.css';

const LeavePage = () => {
  const [leaveBalance, setLeaveBalance] = useState({
    vacationDays: 0,
    sickDays: 0,
    otherDays: 0
  });
  const [user, setUser] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    // Get user data from localStorage
    const userData = JSON.parse(localStorage.getItem('user'));
    if (!userData) {
      navigate('/login');
      return;
    }
    setUser(userData);
    fetchLeaveBalance(userData._id);
  }, [navigate]);

  const fetchLeaveBalance = async (userId) => {
    try {
      setIsLoading(true);
      const response = await fetch(`http://localhost:5000/api/leavebalance/${userId}`);
      
      if (response.status === 404) {
        // No leave balance found, fallback to zeros
        setLeaveBalance({
          vacationDays: 0,
          sickDays: 0,
          otherDays: 0
        });
      } else {
        const data = await response.json();
        if (response.ok) {
          setLeaveBalance(data.balance || {
            vacationDays: 0,
            sickDays: 0,
            otherDays: 0
          });
        } else {
          setError(data.message || 'Failed to fetch leave balance');
        }
      }
    } catch (error) {
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleRequestLeave = () => {
    navigate('/request-leave');
  };

  const handleViewHistory = () => {
    alert('Leave history feature coming soon!');
  };

  if (isLoading) {
    return (
      <div className="leave-page-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your leave balance...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="leave-page-container">
        <div className="error-message">
          <h3>Error</h3>
          <p>{error}</p>
          <button onClick={() => window.location.reload()}>Try Again</button>
        </div>
      </div>
    );
  }

  return (
    <div className="leave-page-container">
      <div className="leave-page-header">
        <h1>My Leave Balance</h1>
        <p>View your available leave days and request time off</p>
      </div>

      <div className="leave-content">
        <div className="user-info-card">
          <div className="user-avatar">
            {user?.name?.charAt(0).toUpperCase()}
          </div>
          <div className="user-details">
            <h2>{user?.name}</h2>
            <p>{user?.email}</p>
            <span className={`user-role ${user?.role}`}>{user?.role}</span>
          </div>
        </div>

        <div className="leave-balance-cards">
          <div className="balance-card vacation">
            <div className="card-icon">
              <i className="fas fa-umbrella-beach"></i>
            </div>
            <div className="card-content">
              <h3>Vacation Days</h3>
              <div className="days-count">
                {leaveBalance.vacationDays}
              </div>
              <p>Available days</p>
            </div>
          </div>

          <div className="balance-card sick">
            <div className="card-icon">
              <i className="fas fa-heartbeat"></i>
            </div>
            <div className="card-content">
              <h3>Sick Days</h3>
              <div className="days-count">
                {leaveBalance.sickDays}
              </div>
              <p>Available days</p>
            </div>
          </div>

          <div className="balance-card other">
            <div className="card-icon">
              <i className="fas fa-calendar-alt"></i>
            </div>
            <div className="card-content">
              <h3>Other Leave</h3>
              <div className="days-count">
                {leaveBalance.otherDays}
              </div>
              <p>Available days</p>
            </div>
          </div>
        </div>

        <div className="action-buttons">
          <button className="btn-primary" onClick={handleRequestLeave}>
            <i className="fas fa-plus"></i>
            Request Leave
          </button>
          <button className="btn-secondary" onClick={handleViewHistory}>
            <i className="fas fa-history"></i>
            View History
          </button>
        </div>

        <div className="leave-info-section">
          <h3>Leave Policy Information</h3>
          <div className="policy-cards">
            <div className="policy-card">
              <h4>Vacation Leave</h4>
              <p>Use your vacation days for planned time off, holidays, and personal days.</p>
            </div>
            <div className="policy-card">
              <h4>Sick Leave</h4>
              <p>Sick days are for illness, medical appointments, and caring for sick family members.</p>
            </div>
            <div className="policy-card">
              <h4>Other Leave</h4>
              <p>Other leave can be used for emergencies, bereavement, or other special circumstances.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeavePage;
