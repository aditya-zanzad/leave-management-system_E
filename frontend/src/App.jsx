import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import Admin from './components/admin/Admin';
import Homepage from './components/Homepage';
import LeaveRequestForm from './components/forms/RequestForm';
import LeavePage from './components/Leavebalenced';
import Addholidays from './components/admin/Addholidays';
import ManageCalendar from './components/admin/Managecalendar';



function App() {
  return (
    <Router>
      <div className="App">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/admin" element={<Admin/>} />
          <Route path="/" element={<Homepage/>} />
          <Route path="/request-leave" element={<LeaveRequestForm/>} />
          <Route path="/leave-balance" element={<LeavePage/>} />
          <Route path="/manage-calendar" element={<ManageCalendar/>} />

          <Route path="/add-holidays" element={<Addholidays/>} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;