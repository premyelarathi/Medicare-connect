
import mongoose from "mongoose";

const medicineSchema = new mongoose.Schema({
  patient: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  guide: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true
  },
  medicineName: {
    type: String,
    required: true,
    trim: true
  },
  dosage: {
    type: String,
    default: ""
  },
  foodTiming: {
    type: String,
    enum: ["before_food", "after_food"],
    default: "after_food"
  },
  doseQuantity: {
    type: Number,
    required: true,
    min: 1
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  minimumStock: {
    type: Number,
    required: true,
    min: 0
  },
  slot: {
    type: String,
    enum: ["morning", "afternoon", "night"],
    required: true
  },
  reminderTime: {
    type: String,
    default: ""
  },
  frontImage: {
    type: String,
    default: ""
  },
  backImage: {
    type: String,
    default: ""
  }
}, { timestamps: true });

const Medicine = mongoose.model("Medicine", medicineSchema);

export default Medicine;
