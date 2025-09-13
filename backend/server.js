import express from 'express';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import connectDB from './connection/db.js';
import authRoutes from './routes/auth.js';  // renamed for clarity
import leaveroutes from './routes/leave.js';
import leavebalance from './routes/leavebalenced.js'; 


dotenv.config();

const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

app.use(cors({
  origin: "http://localhost:5173", // frontend origin
  methods: ["GET", "POST"],
  credentials: true
}));


// Routes
app.use('/api/auth', authRoutes);
app.use('/api/leave', leaveroutes);
app.use('/api/leavebalance', leavebalance);

// Test route
app.get('/', (req, res) => {
    res.send('Hello from the backend!');
});

// Start the server
const port = process.env.PORT || 5000;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});
