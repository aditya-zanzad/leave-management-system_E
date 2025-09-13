# Leave Management System

## Project Overview

The Leave Management System is a full-stack web application built with the MERN stack (MongoDB, Express.js, React, Node.js). It automates managing employee leave requests for a small company of approximately 50 employees by enabling streamlined leave submission, approval workflows, and leave balance tracking.

This system enhances workplace transparency and efficiency with secure authentication, role-based access, leave calendars, and managerial controls.

---

## Features

### User Authentication
- Secure login & registration with JWT tokens.
- Role-based access control: Employees submit leave requests; Managers approve/reject and manage balances.
- Input validation on registration/login forms for secure data entry.

### Leave Request Submission
- User-friendly leave request form with leave type, date pickers, and reasons.
- Client and server-side validation to ensure accuracy.

### Leave Approval Workflow
- Managers review, approve, or reject leave requests with comments.
- Optional email notifications for request status updates.

### Leave Balances
- Tracks vacation, sick, and other leave balances automatically.
- Managers can view and update leave balances.

### Leave Calendar
- Calendar view displays approved leaves for workforce planning.
- Interactive UI for navigating months and viewing leave details.

---

## Technologies Used

- MongoDB: NoSQL database for users, leave requests, and leave balances.
- Express.js & Node.js: Backend API and server logic.
- React: Frontend UI with components and routing.
- Material-UI (MUI): Modern, responsive UI design.
- React Router: Client-side routing.
- Axios: HTTP client for API calls.
- JWT: Secure authentication.
- MUI X Date Pickers: Date selection in forms.
- React-Calendar: Leave calendar visualization.
- CSS & Bootstrap (optional): Custom and additional styling.

---

## Prerequisites

- Node.js (v14+)
- MongoDB (local or MongoDB Atlas)
- Git
- Modern web browser

---

## Installation

### 1. Clone the Repository
git clone https://github.com/aditya-zanzad/leave-management-system_E.git
cd leave-management-system_E

### 2. Backend Setup
cd server
npm install

Create a .env file with:
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000
npm run dev

### 3. Frontend Setup
cd ../client
npm install
npm start


## Usage

- Register a new account at /register as Employee or Manager.
- Login at /login.
- Employees submit leave requests from their dashboard.
- Managers approve/reject requests and manage leave balances from the admin panel.
- Both roles can view the leave calendar for planning.

---

## Project Structure
leave-management-system_E/
├── client/ # React frontend
│ ├── src/
│ │ ├── components/ # Reusable React components
│ │ ├── pages/ # React page views
│ │ ├── AuthPages.css # Auth page styles
│ │ └── App.js # Main app with routing
├── server/ # Express backend
│ ├── routes/ # API route handlers
│ ├── controllers/ # Business logic controllers
│ ├── models/ # Mongoose schemas for User, LeaveRequest, LeaveBalance
│ └── server.js # Main entry point for backend
├── .gitignore
└── README.md


---

## Screenshots  
- **Login Page:** Secure sign-in screen with validation.  
- **Registration Page:** New user sign-up with role selection.  
- **Employee Dashboard:** Leave request form & balance overview.  
- **Manager Admin Panel:** Approve/reject requests & manage balances.  
- **Leave Calendar:** Visual calendar of all approved leaves.  
*(Add actual screenshots here for best visual impact.)*

---

## Learning Outcomes  
- Full MERN stack development proficiency  
- Implemented JWT-based secure authentication  
- Client/server form validation and error handling  
- RESTful API creation for core business workflows  
- React state management with hooks & routing  
- Responsive UI design with MUI and custom CSS  
- Role-based access control and permissions  
- Database schema design for users and leave tracking  

---

## Future Improvements  
- Email notifications for leave status updates  
- Advanced calendar filters by department/employee  
- Support file attachments (e.g. medical certificates)  
- Enhance security with stronger password hashing and sanitization  
- Reporting features for leave usage statistics  

---

## Contributing  
Contributions are welcome!  
1. Fork the repo  
2. Create a branch: `git checkout -b feature/your-feature`  
3. Commit your changes: `git commit -m 'Add your feature'`  
4. Push to branch: `git push origin feature/your-feature`  
5. Open a pull request  
Please ensure code quality and testing.

---

## License  
MIT License - See [LICENSE](https://grok.com/c/LICENSE) for details.

---

## Acknowledgments  
- Inspired by real-world employee management solutions  
- Thanks to open-source libraries: Material-UI, React Calendar, etc.  
- Developed as an academic project demonstrating MERN stack skills.

