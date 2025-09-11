const mongoose = require("mongoose");

const ResumeSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: String,
  education: [
    {
      institution: String,
      degree: String,
      startYear: String,
      endYear: String
    }
  ],
  experience: [
    {
      company: String,
      role: String,
      startDate: String,
      endDate: String,
      description: String
    }
  ],
  skills: [String]
}, { timestamps: true });

module.exports = mongoose.model("Resume", ResumeSchema);

