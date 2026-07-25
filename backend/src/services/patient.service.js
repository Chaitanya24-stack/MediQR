const Patient = require("../models/Patient");

// Create Patient Profile
const createProfile = async (userId, patientData) => {
  const existingPatient = await Patient.findOne({ user: userId });

  if (existingPatient) {
    throw new Error("Patient profile already exists.");
  }

  const patient = await Patient.create({
    user: userId,
    ...patientData,
  });

  return patient;
};
// Update Patient Profile
// Update Patient Profile
const updateProfile = async (userId, updateData) => {

  const patient = await Patient.findOne({ user: userId });

  if (!patient) {
    throw new Error("Patient profile not found.");
  }


  // Remove empty medicine objects
  if (updateData.currentMedicines) {

    updateData.currentMedicines =
      updateData.currentMedicines.filter(
        (medicine) =>
          medicine.name &&
          medicine.dosage &&
          medicine.frequency
      );

  }


  Object.keys(updateData).forEach((key) => {
    patient[key] = updateData[key];
  });


  await patient.save();


  return patient;
};
// Get Logged-in Patient Profile
const getMyProfile = async (userId) => {
  const patient = await Patient.findOne({ user: userId }).populate(
    "user",
    "name email role"
  );

  if (!patient) {
    throw new Error("Patient profile not found.");
  }

  return patient;
};

module.exports = {
  createProfile,
  updateProfile,
  getMyProfile,
};