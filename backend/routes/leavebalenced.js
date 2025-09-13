import express from "express";
import LeaveBalance from "../models/LeaveBalance.js";
import User from "../models/User.js";

const router = express.Router();

// 1️⃣ Fetch all employees with their leave balances
// 4️⃣ Fetch all users
router.get("/users", async (req, res) => {
  try {
    const users = await User.find().select("name email"); // Only select necessary fields
    res.json({ users });
  } catch (error) {
    console.error("Error fetching all users:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// fetch all balence leaved 

router.get("/all-balenced", async (req, res) => {
   try{
      const balance = await LeaveBalance.find().populate("user", "name email");
      res.json({ balance });
   }catch(error){
      console.error("Error fetching leave balance:", error);
      res.status(500).json({ message: "Server error", error: error.message });
   }
})

// 2️⃣ Fetch a particular user's leave balance by userId
router.get("/:userId", async (req, res) => {
  try {
    const { userId } = req.params;

    const balance = await LeaveBalance.findOne({ user: userId })
      .populate("user", "name email");

    if (!balance) return res.status(404).json({ message: "Leave balance not found" });

    res.json({ balance });
  } catch (error) {
    console.error("Error fetching leave balance:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// 3️⃣ Create or update leave balance for a user
router.post("/add-or-update", async (req, res) => {
  try {
    const { userId, vacationDays = 12, sickDays = 10, otherDays = 5 } = req.body;

    let balance = await LeaveBalance.findOne({ user: userId });

    if (balance) {
      // Update existing balance
      balance.vacationDays = vacationDays;
      balance.sickDays = sickDays;
      balance.otherDays = otherDays;
      await balance.save();
      return res.json({ message: "Leave balance updated", balance });
    }

    // Create new balance
    balance = new LeaveBalance({
      user: userId,
      vacationDays,
      sickDays,
      otherDays
    });

    await balance.save();
    res.status(201).json({ message: "Leave balance created", balance });
  } catch (error) {
    console.error("Error adding/updating leave balance:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

export default router;
