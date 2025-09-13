import mongoose from "mongoose";

const leaveBalanceSchema = new mongoose.Schema({
  user: {  // lowercase for convention
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",  // must be the string name of the User model
    required: true
  },
  vacationDays: {
    type: Number,
    required: true,
    default: 12  // default 12 days per year
  },
  sickDays: {
    type: Number,
    required: true,
    default: 10  // default 10 days per year
  },
  otherDays: {
    type: Number,
    required: true,
    default: 5   // optional, for other types of leave
  }
}, { timestamps: true });

const LeaveBalance = mongoose.model("LeaveBalance", leaveBalanceSchema);
export default LeaveBalance;
