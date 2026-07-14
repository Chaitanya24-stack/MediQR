const patientService = require("../services/patient.service");

const createPatientProfile = async (req, res) => {
  try {
    const patient = await patientService.createProfile(
      req.user._id,
      req.body
    );

    res.status(201).json({
      success: true,
      message: "Patient profile created successfully.",
      data: patient,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
const getMyProfile = async (req, res) => {
  try {
    const patient = await patientService.getMyProfile(req.user._id);

    res.status(200).json({
      success: true,
      data: patient,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
const updatePatientProfile = async (req, res) => {
  try {
    const patient = await patientService.updateProfile(
      req.user._id,
      req.body
    );

    res.status(200).json({
      success: true,
      message: "Patient profile updated successfully.",
      data: patient,
    });
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};
const Patient = require("../models/Patient");

const updateLocation = async (req, res) => {
  try {
    const { latitude, longitude } = req.body;

    if (!latitude || !longitude) {
      return res.status(400).json({
        success: false,
        message: "Latitude and Longitude are required.",
      });
    }

    const patient = await Patient.findOne({ user: req.user._id });

    if (!patient) {
      return res.status(404).json({
        success: false,
        message: "Patient not found.",
      });
    }

    patient.location = {
      latitude,
      longitude,
    };

    await patient.save();

    res.json({
      success: true,
      message: "Location updated successfully.",
      location: patient.location,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  createPatientProfile,
  getMyProfile,
  updatePatientProfile,
  updateLocation,
};