const Patient = require("../models/Patient");
const ScanLog = require("../models/ScanLog");

const scanPatientQR = async (token, user, req) => {
  const patient = await Patient.findOne({ qrToken: token }).populate(
    "user",
    "name email role"
  );

  if (!patient) {
    throw new Error("Invalid QR Code");
  }

  // Update last scanned time
  patient.lastScannedAt = new Date();
  await patient.save();

  // Save scan log
  await ScanLog.create({
    patient: patient._id,
    scannedBy: user._id,
    scannerRole: user.role,
    ipAddress: req?.ip || "",
    userAgent: req?.headers["user-agent"] || "",
  });

  switch (user.role) {
    case "doctor":
  return {
    access: "doctor",
    patient: {
      ...patient.toObject(),
      reports: patient.reports,
    },
  };

    case "ambulance":
        return {
          access: "ambulance",
          patient: {
            bloodGroup: patient.bloodGroup,
            allergies: patient.allergies,
            currentMedicines: patient.currentMedicines,
            emergencyContacts: patient.emergencyContacts,
          },
        };

    case "patient":
        if (patient.user._id.toString() !== user._id.toString()) {
          throw new Error("Access denied.");
        }

        return {
          access: "patient",
          patient,
        };

    default:
        return {
          access: "public",
          patient: {
            emergencyContacts: patient.emergencyContacts,
          },
        };
  }
};

module.exports = {
  scanPatientQR,
};
