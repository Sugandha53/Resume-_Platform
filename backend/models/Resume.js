const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, default: "My Resume", trim: true },
  fullName: { type: String, required: true, trim: true },
  email: { type: String, required: true, trim: true },
  phone: { type: String, default: "" },
  summary: { type: String, default: "" },
  education: [{
    institution: String,
    degree: String,
    startYear: String,
    endYear: String
  }],
  experience: [{
    company: String,
    role: String,
    startDate: String,
    endDate: String,
    description: String
  }],
  skills: [{ type: String, trim: true }]
}, { timestamps: true });

module.exports = mongoose.model("Resume", ResumeSchema);
