const express = require("express");
const router = express.Router();
const mongoose = require("mongoose"); // <-- Add this
const Resume = require("../models/Resume");
const { protect } = require("../middleware/authMiddleware");

// ------------------ CREATE Resume ------------------
router.post("/", protect, async (req, res) => {
  try {
    const { fullName, email, phone, education, experience, skills } = req.body;

    const resume = new Resume({
      userId: req.user._id,
      fullName,
      email,
      phone,
      education,
      experience,
      skills
    });

    const savedResume = await resume.save();
    res.status(201).json(savedResume);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while creating resume" });
  }
});

// ------------------ GET All Resumes ------------------
router.get("/", protect, async (req, res) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id });
    res.json(resumes);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching resumes" });
  }
});

// ------------------ GET Single Resume by ID ------------------
router.get("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ Validate ObjectId
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID" });
    }

    const resume = await Resume.findOne({ _id: id, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found" });

    res.json(resume);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while fetching resume" });
  }
});

// ------------------ UPDATE Resume by ID ------------------
router.put("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID" });
    }

    const updatedResume = await Resume.findOneAndUpdate(
      { _id: id, userId: req.user._id },
      { $set: req.body },
      { new: true }
    );

    if (!updatedResume) return res.status(404).json({ message: "Resume not found" });
    res.json(updatedResume);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while updating resume" });
  }
});

// ------------------ DELETE Resume by ID ------------------
router.delete("/:id", protect, async (req, res) => {
  try {
    const { id } = req.params;

    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ message: "Invalid resume ID" });
    }

    const deletedResume = await Resume.findOneAndDelete({ _id: id, userId: req.user._id });
    if (!deletedResume) return res.status(404).json({ message: "Resume not found" });

    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error while deleting resume" });
  }
});

module.exports = router;
