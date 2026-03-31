import mongoose from "mongoose";

const issueSchema = new mongoose.Schema({
  user: String, // store name like "shreyas"
  title: String,
  description: String,
  category: String,
  location: String,
  status: {
    type: String,
    default: "pending"
  }
}, { timestamps: true });

export default mongoose.model("Issue", issueSchema);