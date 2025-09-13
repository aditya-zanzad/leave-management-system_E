import express from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import User from "../models/User.js";

const app = express();

app.post('/register', async (req, res) => {
    try {
        const { name, email, password, role } = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({
            name,
            email,
            password: hashedPassword,
            role
        });
        await user.save();
        res.status(201).json({ message: 'User registered successfully' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) return res.status(400).json({ message: 'Invalid credentials' });

        // Check password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        // Create token with userId and role
        const token = jwt.sign(
            { userId: user._id, role: user.role },
            process.env.JWT_SECRET,
            { expiresIn: '1h' } // optional: token expiration
        );

        // Send token along with user details
        res.json({
            token,
            user: {
                name: user.name,
                email: user.email,
                role: user.role,
                _id: user._id
            }
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: 'Server error' });
    }
});

app.get('/me', async (req, res) => {
  try {
    // Get user ID from authenticated session/token (JWT, session, etc.)
    const userId = req.user?._id || req.user?.id;
    
    if (!userId) {
      return res.status(401).json({ message: 'Authentication required' });
    }

    const user = await User.findById(userId).select('-password');
    
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      role: user.role || 'employee',
      // Add other non-sensitive fields as needed
    });
  } catch (error) {
    console.error('Error fetching user:', error);
    res.status(500).json({ 
      message: 'Server error',
      error: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
});

app.post('/api/leave/:id/decision', async (req, res) => {
  const { decision, comments, leaveDays } = req.body;
  const request = await LeaveRequest.findById(req.params.id);
  const user = await User.findOne({ email: request.email });

  if (decision === 'approved') {
    if (user.leaveBalance < leaveDays) {
      return res.status(400).json({ message: 'Insufficient leave balance.' });
    }
    user.leaveBalance -= leaveDays;
    await user.save();
  }

  request.status = decision;
  request.comments = comments;
  await request.save();

  res.json({ message: `Leave request ${decision} successfully!` });
});
export default app;
