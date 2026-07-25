const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const morgan = require("morgan");
const path = require("path");
const authRoutes = require("./routes/auth.routes");
const testRoutes = require("./routes/test.routes");
const patientRoutes = require("./routes/patient.routes");
const qrRoutes = require("./routes/qr.routes");
const bloodRoutes = require("./routes/blood.routes");
const reportRoutes = require("./routes/report.routes");
const aiRoutes = require("./routes/ai.routes");
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(cors());
app.use(helmet());
app.use(morgan("dev"));
app.use(
  "/uploads",
  express.static(path.join(__dirname, "uploads"))
);
// Health Check Route
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "🚀 MediQR Backend is Running Successfully",
  });
});

app.use("/api/auth", authRoutes);
app.use("/api/test", testRoutes);
app.use("/api/patient", patientRoutes);
app.use("/api/qr", qrRoutes);
app.use("/api/blood", bloodRoutes);
app.use("/api/report", reportRoutes);
app.use("/api/ai", aiRoutes);
module.exports = app;