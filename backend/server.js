import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";
import path from "path";
import { fileURLToPath } from "url";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import patientRoutes from "./routes/patientRoutes.js";
import medicineRoutes from "./routes/medicineRoutes.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, ".env") });

const app = express();

const normalizeOrigin = (url = "") => url.trim().replace(/\/+$/, "");

const allowedOrigins = [
  "http://localhost:5173",
  "http://localhost:3000",
  "https://medicare-connect-people.vercel.app",
  "https://medicare-connect-peach.vercel.app",
  process.env.FRONTEND_URL,
]
  .filter(Boolean)
  .map(normalizeOrigin);

const corsOptions = {
  origin(origin, callback) {
    if (!origin) {
      return callback(null, true);
    }

    const cleanedOrigin = normalizeOrigin(origin);
    const isAllowed =
      allowedOrigins.includes(cleanedOrigin) ||
      /^https:\/\/medicare-connect-people(-[a-z0-9-]+)?\.vercel\.app$/i.test(
        cleanedOrigin
      );

    if (isAllowed) {
      return callback(null, true);
    }

    return callback(new Error(`Not allowed by CORS: ${origin}`));
  },
  credentials: true,
  methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));
app.options(/.*/, cors(corsOptions));

app.use(express.json());

app.use("/uploads", express.static(path.join(__dirname, "uploads")));

app.use("/api/auth", authRoutes);
app.use("/api/patients", patientRoutes);
app.use("/api/medicines", medicineRoutes);

app.get("/", (req, res) => {
  res.send("MediCare Connect Backend Running");
});

app.get("/api/health", (req, res) => {
  const databaseConnected = mongoose.connection.readyState === 1;

  res.status(databaseConnected ? 200 : 503).json({
    success: databaseConnected,
    api: "running",
    database: databaseConnected ? "connected" : "unavailable",
  });
});

const PORT = Number(process.env.PORT) || 5000;

function connectDatabase() {
  connectDB().catch((error) => {
    console.error("MongoDB connection failed:", error.message);
    setTimeout(connectDatabase, 10000).unref();
  });
}

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

connectDatabase();
