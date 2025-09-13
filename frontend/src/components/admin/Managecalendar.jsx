import React from 'react';

const ManageCalendar = () => {
  return (
    <div style={{ padding: '20px', textAlign: 'center' }}>
      <h2>Manage Calendar</h2>
      <iframe
        src="https://calendar.google.com/calendar/embed?src=YWUyZTczOGI2NjNjN2M2ZjUzMTFkZjYzODFkNDE0Zjk3OWU3ZTdkZDgwZDkzMDEwOWU1ZThiNTQ3ODRjZGQ1MUBncm91cC5jYWxlbmRhci5nb29nbGUuY29t&ctz=Asia/Kolkata"
        style={{ border: 0 }}
        width="800"
        height="600"
        frameBorder="0"
        scrolling="no"
        title="Google Calendar"
      ></iframe>
    </div>
  );
};

export default ManageCalendar;
