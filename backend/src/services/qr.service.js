const Patient = require("../models/Patient");
const generateQRCode = require("../utils/qrGenerator");
const generateQrToken = require("../utils/generateQrToken");

const generatePatientQR = async (userId) => {
  const patient = await Patient.findOne({ user: userId });

  if (!patient) {
    throw new Error("Patient profile not found.");
  }

  // Generate token only once
  if (!patient.qrToken) {
    patient.qrToken = generateQrToken();
  }

  const qr = await generateQRCode(patient.qrToken);

  patient.qrCode = qr.qrImage;
  patient.qrGeneratedAt = new Date();

  await patient.save();

  return {
    qrImage: qr.qrImage,
    qrToken: patient.qrToken,
  };
};

module.exports = {
  generatePatientQR,
};