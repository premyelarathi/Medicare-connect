
import express from "express";
import Medicine from "../models/Medicine.js";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";
import upload from "../middleware/upload.js";

const router = express.Router();

// Add Medicines
router.post("/add", authMiddleware, upload.any(), async (req, res) => {
  try {
    if (req.user.role !== "guide") {
      return res.status(403).json({
        message: "Only guides can add medicines"
      });
    }

    const { patientId, morning, afternoon, night } = req.body;

    if (!patientId || !req.body.schedule) {
      return res.status(400).json({
        message: "Please select a patient and add medicines"
      });
    }

    const patient = await User.findOne({
      _id: patientId,
      role: "patient",
      guides: req.user.id
    });

    if (!patient) {
      return res.status(404).json({
        message: "Patient not found or not connected to you"
      });
    }

    let schedule;

    try {
      schedule = JSON.parse(req.body.schedule);
    } catch (error) {
      return res.status(400).json({
        message: "Invalid medicine schedule"
      });
    }

    const slots = ["morning", "afternoon", "night"];
    const files = req.files || [];
    const medicinesToSave = [];

    for (const slot of slots) {
      const slotMedicines = schedule[slot];

      if (!Array.isArray(slotMedicines)) {
        return res.status(400).json({
          message: "Invalid medicine schedule"
        });
      }

      for (const medicine of slotMedicines) {
        if (
          !medicine.name ||
          !medicine.name.trim() ||
          !Number.isInteger(Number(medicine.quantity)) ||
          Number(medicine.quantity) < 1 ||
          !Number.isFinite(Number(medicine.totalQuantity)) ||
          Number(medicine.totalQuantity) < 0 ||
          !Number.isFinite(Number(medicine.minimumStock)) ||
          Number(medicine.minimumStock) < 0 ||
          Number(medicine.minimumStock) > Number(medicine.totalQuantity)
        ) {
          return res.status(400).json({
            message: "Please enter valid details for every medicine"
          });
        }

        const frontFile = files.find(
          file => file.fieldname === medicine.frontImageField
        );

        const backFile = files.find(
          file => file.fieldname === medicine.backImageField
        );

        medicinesToSave.push({
          patient: patient._id,
          guide: req.user.id,
          medicineName: medicine.name.trim(),
          doseQuantity: Number(medicine.quantity),
          quantity: Number(medicine.totalQuantity),
          minimumStock: Number(medicine.minimumStock),
          slot,
          reminderTime: req.body[slot] || "",
          frontImage: frontFile
            ? `/uploads/${frontFile.filename}`
            : "",
          backImage: backFile
            ? `/uploads/${backFile.filename}`
            : ""
        });
      }
    }

    if (medicinesToSave.length === 0) {
      return res.status(400).json({
        message: "Please add at least one medicine"
      });
    }

    const medicines = await Medicine.insertMany(medicinesToSave);

    res.status(201).json({
      success: true,
      message: "Medicines added successfully",
      medicines
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to add medicines"
    });
  }
});

// Get Medicines
router.get("/:patientId", authMiddleware, async (req, res) => {
  try {
    const { patientId } = req.params;

    if (req.user.role === "guide") {
      const patient = await User.findOne({
        _id: patientId,
        role: "patient",
        guides: req.user.id
      });

      if (!patient) {
        return res.status(404).json({
          message: "Patient not found or not connected"
        });
      }
    } else if (req.user.role === "patient") {
      if (req.user.id !== patientId) {
        return res.status(403).json({
          message: "You can only view your own medicines"
        });
      }
    } else {
      return res.status(403).json({
        message: "Access denied"
      });
    }

    const medicines = await Medicine.find({
      patient: patientId
    }).sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      medicines
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to fetch medicines"
    });
  }
});

export default router;
