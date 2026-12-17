
import express from "express";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

// Add Patient
router.post("/add", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "guide") {
      return res.status(403).json({
        message: "Only guides can add patients"
      });
    }

    const guide = await User.findOne({
      _id: req.user.id,
      role: "guide"
    });

    if (!guide) {
      return res.status(404).json({
        message: "Guide not found"
      });
    }

    const { phone } = req.body;

    if (!phone) {
      return res.status(400).json({
        message: "Please enter patient phone number"
      });
    }

    const patient = await User.findOne({
      phone,
      role: "patient"
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found. Please check phone number."
      });
    }

    patient.guides = patient.guides || [];

    if (patient.guides.some(id => id.toString() === guide._id.toString())) {
      return res.status(409).json({
        message: "Patient already connected"
      });
    }

    patient.guides.push(guide._id);
    await patient.save();

    res.status(200).json({
      success: true,
      message: "Patient added successfully",
      patient: {
        id: patient._id,
        fullName: patient.fullName,
        phone: patient.phone
      }
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to add patient"
    });
  }
});

// Get Connected Patients
router.get("/my-patients", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "guide") {
      return res.status(403).json({
        message: "Only guides can view patients"
      });
    }

    const patients = await User.find({
      role: "patient",
      guides: req.user.id
    }).select("fullName phone");

    res.status(200).json({
      success: true,
      patients
    });

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch patients"
    });
  }
});

export default router;
