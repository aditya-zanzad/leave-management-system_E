Leave Management System

Project Overview
The Leave Management System is a full-stack web application built using the MERN stack (MongoDB, Express.js, React, Node.js) to automate the process of requesting, approving, and tracking employee leave requests for a small company with approximately 50 employees. This system enhances transparency and efficiency in managing employee absences by providing secure user authentication, a streamlined leave approval workflow, leave balance tracking, and a calendar view for leave schedules. This project was developed as part of an academic assignment to demonstrate proficiency in full-stack web development using the MERN stack.
Features
The Leave Management System includes the following features, addressing all project requirements:

User Authentication:

Secure login and registration for employees and managers using JSON Web Tokens (JWT) for authentication.
Role-based access control with two user roles: Employee (can submit leave requests) and Manager (can approve/reject requests and manage leave balances).
Input validation for registration and login forms to ensure secure and accurate data entry.


Leave Request Submission:

A user-friendly form for employees to submit leave requests, including:
Leave Type: Vacation, Sick Leave, or Other.
Start Date and End Date: Selected via a date picker.
Reason: A text field for explaining the leave request.


Client-side and server-side validation to ensure all required fields are completed correctly.


Leave Approval Workflow:

Leave requests are routed to the appropriate manager for review.
Managers can view pending requests, approve or reject them, and add comments (e.g., reason for rejection).
Email notifications (optional) to inform employees of request status updates.


Leave Balances:

Tracks employee leave balances for vacation days, sick days, and other leave types.
Automatically updates balances upon approval or rejection of leave requests.
Managers can view and update employee leave balances via a dedicated interface.


Leave Calendar:

A calendar view displaying approved leave schedules for all employees.
Highlights dates when employees are on leave, aiding in workforce planning.
Interactive UI for navigating months and viewing leave details.



Technologies Used

MongoDB: NoSQL database for storing user data, leave requests, and leave balances.
Express.js: Backend framework for handling API routes and server logic.
React: Frontend library for building a responsive, component-based user interface.
Node.js: Runtime environment for the backend server.
Additional Libraries and Tools:
Material-UI: For a modern, responsive UI design.
React Router: For client-side routing.
Axios: For making HTTP requests to the backend API.
JWT: For secure authentication.
MUI X Date Pickers: For date selection in forms.
React-Calendar (or similar): For the leave calendar view.
Bootstrap (optional): For additional styling.


CSS: Custom styles for a consistent look and feel, as seen in AuthPages.css.

Prerequisites
To run this project locally, ensure you have the following installed:

Node.js (v14.x or higher)
MongoDB (local or cloud instance, e.g., MongoDB Atlas)
Git (for cloning the repository)
A modern web browser (e.g., Chrome, Firefox)

Installation

Clone the Repository:
git clone https://github.com/aditya-zanzad/leave-management-system_E.git
cd leave-management-system_E


Set Up the Backend:

Navigate to the server folder:cd server


Install dependencies:npm install


Create a .env file in the server folder and add your MongoDB connection string and JWT secret:MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
PORT=5000


Start the backend server:npm run dev




Set Up the Frontend:

Navigate to the client folder:cd ../client


Install dependencies:npm install


Start the React frontend:npm start




Access the Application:

Open your browser and navigate to http://localhost:3000 to access the frontend.
The backend API will be available at http://localhost:5000.



Project Structure
leave-management-system_E/
├── client/                   # React frontend
│   ├── src/
│   │   ├── components/       # Reusable React components (e.g., AddHolidays, LoginPage, RegisterPage)
│   │   ├── pages/            # Page components (e.g., Dashboard, Admin)
│   │   ├── AuthPages.css     # Styles for authentication pages
│   │   └── App.js            # Main app component with routing
├── server/                   # Node.js/Express backend
│   ├── routes/               # API routes (e.g., auth, leavebalance)
│   ├── models/               # MongoDB schemas (e.g., User, LeaveRequest, LeaveBalance)
│   ├── controllers/          # Route handlers
│   └── server.js             # Main server file
├── .gitignore                # Files and folders to ignore in Git
└── README.md                 # Project documentation

Usage

Register an Account:

Navigate to /register to create a new account as an Employee or Manager.
Fill in the required fields (name, email, password, role) and submit.


Log In:

Go to /login, enter your email and password, and sign in.
Employees are redirected to /dashboard, while Managers are redirected to /admin.


Submit a Leave Request:

Employees can access the leave request form on their dashboard.
Select the leave type, dates, and provide a reason, then submit.


Approve/Reject Requests (Managers):

Managers can view pending leave requests in the admin panel, approve or reject them, and add comments.


View Leave Balances:

Employees can see their leave balances on their dashboard.
Managers can manage balances for all employees in the admin panel.


Check the Leave Calendar:

Both roles can view the calendar to see approved leaves and plan accordingly.



Screenshots
(Screenshots can be added here to showcase the UI. For example:)

Login Page: Displays the sign-in form with email and password fields.
Registration Page: Form for creating a new user account.
Employee Dashboard: Shows leave request form and leave balance.
Admin Panel: Displays leave requests and leave balance management.
Leave Calendar: Visualizes employee leave schedules.

(Note: Add actual screenshot images to the repository and link them here, e.g., ![Login Page](screenshots/login.png))
Learning Outcomes
This project demonstrates proficiency in the following areas:

MERN Stack Development: Building a full-stack application with MongoDB, Express.js, React, and Node.js.
User Authentication: Implementing secure JWT-based authentication.
Form Validation: Client-side and server-side validation for forms.
API Development: Creating RESTful APIs for leave management and user operations.
State Management: Using React hooks (useState, useEffect) for managing UI state.
Responsive Design: Creating a user-friendly interface with Material-UI and custom CSS.
Database Management: Designing MongoDB schemas for users, leave requests, and balances.
Role-Based Access Control: Implementing different permissions for Employees and Managers.

Future Improvements

Add email notifications for leave request status updates using a service like Nodemailer.
Implement a more advanced calendar view with filtering options (e.g., by department or employee).
Add support for file attachments in leave requests (e.g., medical certificates for sick leave).
Enhance security with password hashing (using bcrypt) and input sanitization.
Introduce a reporting feature for managers to generate leave usage reports.

Contributing
Contributions are welcome! To contribute:

Fork the repository.
Create a new branch (git checkout -b feature/your-feature).
Make your changes and commit them (git commit -m 'Add your feature').
Push to the branch (git push origin feature/your-feature).
Open a pull request.

Please ensure your code follows the project's coding standards and includes relevant tests.
License
This project is licensed under the MIT License. See the LICENSE file for details.
Acknowledgments

Inspired by real-world employee management systems and MERN stack tutorials.
Thanks to the open-source community for libraries like Material-UI and React-Calendar.
Built as part of an academic assignment to demonstrate full-stack development skills.
