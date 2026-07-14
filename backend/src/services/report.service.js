const Patient = require("../models/Patient");

const uploadReport = async (userId, file) => {
  const patient = await Patient.findOne({ user: userId });

  if (!patient) {
    throw new Error("Patient profile not found.");
  }

  patient.reports.push({
    fileName: file.originalname,
    fileUrl: `/uploads/reports/${file.filename}`,
  });

  await patient.save();

  return patient.reports;
};

module.exports = {
  uploadReport,
};