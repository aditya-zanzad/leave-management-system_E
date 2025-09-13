import mongoose from "mongoose"
const userSchema = new mongoose.Schema({
   name:{
      type: String,
      required: true
   },
   email:{
      type: String,
      required: true
   },
   password:{
      type: String,
      required: true
   },
   role:{
      type: String,
      enum:["employee","manager"],
      default:"employee"
   }
})

const User = mongoose.model("User",userSchema)
export default User