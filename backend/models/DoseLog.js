import mongoose from "mongoose";

const doseLogSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  medicine: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Medicine",
    required: true
  },
  slot: {
    type: String,
    enum: ["morning", "afternoon", "night"],
    required: true
  },
  doseQuantity: {
    type: Number,
    required: true,
    min: 1
  },
  dateKey: {
    type: String,
    required: true
  }
}, { timestamps: true });

doseLogSchema.index(
  { patient: 1, medicine: 1, slot: 1, dateKey: 1 },
  { unique: true }
);

const DoseLog = mongoose.model("DoseLog", doseLogSchema);

export default DoseLog;