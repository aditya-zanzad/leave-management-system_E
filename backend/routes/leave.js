import express from "express";
import LeaveRequest from "../models/Leaverequest.js";

const router = express.Router();

// Route to submit a leave request (no token required)
router.post("/request", async (req, res) => {
  try {
    const { name, email, leaveType, startDate, endDate, reason } = req.body;

    // Validate required fields
    if (!name || !email || !leaveType || !startDate || !endDate || !reason) {
      return res.status(400).json({ message: "All fields are required" });
    }

    // Validate email format
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ message: "Invalid email format" });
    }

    // Validate leaveType
    if (!["vacation", "sick", "other"].includes(leaveType)) {
      return res.status(400).json({ message: "Invalid leave type" });
    }

    // Create leave request
    const leave = new LeaveRequest({
      name,
      email,
      leaveType,
      startDate: new Date(startDate), // Ensure date format
      endDate: new Date(endDate), // Ensure date format
      reason,
      status: "pending", // Default value from schema
      managerComment: "", // Default value from schema
    });

    await leave.save();

    res.status(201).json({ message: "Leave requested successfully", request: leave });
  } catch (error) {
    console.error("Error submitting leave request:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Route to fetch all leave requests (no token required)
router.get("/requests", async (req, res) => {
  try {
    const requests = await LeaveRequest.find(); // Fetch all requests
    res.json({ requests });
  } catch (error) {
    console.error("Error fetching leave requests:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Route to update leave request status
router.post("/:id/decision", async (req, res) => {
  try {
    const { id } = req.params;
    const { decision, comments } = req.body;

    // Validate decision
    if (!["approved", "rejected"].includes(decision)) {
      return res.status(400).json({ message: "Invalid decision" });
    }

    // Update leave request
    const leave = await LeaveRequest.findByIdAndUpdate(
      id,
      { status: decision, managerComment: comments || "" },
      { new: true }
    );

    if (!leave) {
      return res.status(404).json({ message: "Leave request not found" });
    }

    res.json({ message: `Request ${decision} successfully`, request: leave });
  } catch (error) {
    console.error("Error processing decision:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});



export default router;