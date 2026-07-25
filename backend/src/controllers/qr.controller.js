const qrService = require("../services/qr.service");
const scanService = require("../services/scan.service");


const generateQR = async (req, res) => {
  try {
    const qr = await qrService.generatePatientQR(req.user._id);

    res.status(200).json({
      success: true,
      message: "QR generated successfully.",
      data: qr,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

const scanQR = async (req, res) => {
  try {
    const result = await scanService.scanPatientQR(
  req.params.token,
  req.user,
  req
);

    res.status(200).json({
      success: true,
      data: result,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
const Patient = require("../models/Patient");

const publicScanQR = async (req, res) => {
  try {
    const patient = await Patient.findOne({
      qrToken: req.params.token,
    }).populate("user", "name");

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found.",
      });
    }

    res.json({
      success: true,
      data: {
        name: patient.user?.name,
        bloodGroup: patient.bloodGroup,
        allergies: patient.allergies,
        emergencyContacts: patient.emergencyContacts,
      },
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  generateQR,
  scanQR,
};
module.exports = {
  generateQR,
  scanQR,
  publicScanQR,
};