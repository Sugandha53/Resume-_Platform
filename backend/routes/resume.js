const express = require("express");
const mongoose = require("mongoose");
const Resume = require("../models/Resume");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();
router.use(protect);

function cleanResume(body) {
  return {
    title: body.title || "My Resume",
    fullName: body.fullName,
    email: body.email,
    phone: body.phone || "",
    summary: body.summary || "",
    education: Array.isArray(body.education) ? body.education : [],
    experience: Array.isArray(body.experience) ? body.experience : [],
    skills: Array.isArray(body.skills) ? body.skills : []
  };
}

router.get("/", async (req, res, next) => {
  try {
    const resumes = await Resume.find({ userId: req.user._id }).sort({ updatedAt: -1 });
    res.json(resumes);
  } catch (error) {
    next(error);
  }
});

router.post("/", async (req, res, next) => {
  try {
    const data = cleanResume(req.body);
    if (!data.fullName || !data.email) {
      return res.status(400).json({ message: "Full name and email are required" });
    }
    const resume = await Resume.create({ ...data, userId: req.user._id });
    res.status(201).json(resume);
  } catch (error) {
    next(error);
  }
});

router.get("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid resume ID" });
    }
    const resume = await Resume.findOne({ _id: req.params.id, userId: req.user._id });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (error) {
    next(error);
  }
});

router.put("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid resume ID" });
    }
    const data = cleanResume(req.body);
    if (!data.fullName || !data.email) {
      return res.status(400).json({ message: "Full name and email are required" });
    }
    const resume = await Resume.findOneAndUpdate(
      { _id: req.params.id, userId: req.user._id },
      { $set: data },
      { new: true, runValidators: true }
    );
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json(resume);
  } catch (error) {
    next(error);
  }
});

router.delete("/:id", async (req, res, next) => {
  try {
    if (!mongoose.isValidObjectId(req.params.id)) {
      return res.status(400).json({ message: "Invalid resume ID" });
    }
    const resume = await Resume.findOneAndDelete({
      _id: req.params.id,
      userId: req.user._id
    });
    if (!resume) return res.status(404).json({ message: "Resume not found" });
    res.json({ message: "Resume deleted successfully" });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
