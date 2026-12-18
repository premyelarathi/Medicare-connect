
import express from "express";
import mongoose from "mongoose";
import Medicine from "../models/Medicine.js";
import DoseLog from "../models/DoseLog.js";
import Notification from "../models/Notification.js";
import User from "../models/User.js";
import authMiddleware from "../middleware/authMiddleware.js";

const router = express.Router();

function getIndiaDateKey() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Kolkata",
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(new Date());

  const values = {};

  parts.forEach(part => {
    values[part.type] = part.value;
  });

  return `${values.year}-${values.month}-${values.day}`;
}

router.post("/confirm", authMiddleware, async (req, res) => {
  if (req.user.role !== "patient") {
    return res.status(403).json({
      success: false,
      message: "Only patients can confirm doses"
    });
  }

  const { medicineId, slot } = req.body;

  if (
    !medicineId ||
    !mongoose.Types.ObjectId.isValid(medicineId) ||
    !["morning", "afternoon", "night"].includes(slot)
  ) {
    return res.status(400).json({
      success: false,
      message: "Invalid medicine or dose slot"
    });
  }

  const session = await mongoose.startSession();

  try {
    let updatedMedicine;
    let lowStockRecipients = [];

    const dateKey = getIndiaDateKey();

    await session.withTransaction(async () => {
      const medicine = await Medicine.findOne({
        _id: medicineId,
        patient: req.user.id,
        slot
      }).session(session);

      if (!medicine) {
        const error = new Error("Medicine not found");
        error.status = 404;
        throw error;
      }

      const existingLog = await DoseLog.findOne({
        patient: req.user.id,
        medicine: medicineId,
        slot,
        dateKey
      }).session(session);

      if (existingLog) {
        const error = new Error("This dose has already been confirmed today");
        error.status = 409;
        throw error;
      }

      const updated = await Medicine.findOneAndUpdate(
        {
          _id: medicineId,
          patient: req.user.id,
          slot,
          quantity: { $gte: medicine.doseQuantity }
        },
        {
          $inc: {
            quantity: -medicine.doseQuantity
          }
        },
        {
          new: true,
          session
        }
      );

      if (!updated) {
        const error = new Error("Insufficient medicine stock");
        error.status = 409;
        throw error;
      }

      await DoseLog.create([{
        patient: req.user.id,
        medicine: medicineId,
        slot,
        doseQuantity: medicine.doseQuantity,
        dateKey
      }], { session });

      if (
        medicine.quantity > medicine.minimumStock &&
        updated.quantity <= medicine.minimumStock
      ) {
        const patient = await User.findById(req.user.id)
          .session(session);

        lowStockRecipients = [
          ...new Set([
            req.user.id,
            ...(patient?.guides || []).map(id => id.toString())
          ])
        ];

        const message = `${medicine.medicineName} stock is low. Only ${updated.quantity} tablets remaining.`;

        await Notification.insertMany(
          lowStockRecipients.map(recipient => ({
            recipient,
            patient: req.user.id,
            medicine: medicineId,
            type: "low_stock",
            message
          })),
          { session }
        );
      }

      updatedMedicine = updated;
    });

    res.status(200).json({
      success: true,
      message: "Dose confirmed successfully",
      medicine: updatedMedicine
    });

  } catch (error) {
    res.status(error.status || 500).json({
      success: false,
      message: error.message || "Failed to confirm dose"
    });
  } finally {
    await session.endSession();
  }
});

router.get("/today", authMiddleware, async (req, res) => {
  try {
    if (req.user.role !== "patient") {
      return res.status(403).json({
        success: false,
        message: "Only patients can view their dose logs"
      });
    }

    const logs = await DoseLog.find({
      patient: req.user.id,
      dateKey: getIndiaDateKey()
    }).populate("medicine", "medicineName slot");

    res.status(200).json({
      success: true,
      logs
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch dose logs"
    });
  }
});

export default router;
