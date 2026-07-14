const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    dosage: {
      type: String,
      required: true,
      trim: true,
    },

    frequency: {
      type: String,
      required: true,
      trim: true,
    },

    duration: {
      type: String,
      default: "",
    },
  },
  { _id: false }
);

const emergencyContactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    relationship: {
      type: String,
      required: true,
    },

    phone: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);

const patientSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    dateOfBirth: Date,

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
    },

    bloodGroup: {
      type: String,
      enum: [
        "A+",
        "A-",
        "B+",
        "B-",
        "AB+",
        "AB-",
        "O+",
        "O-",
      ],
      required: true,
    },
    location: {
  latitude: {
    type: Number,
    default: 17.4239,
  },
  longitude: {
    type: Number,
    default: 78.4070,
  },
},

    height: Number,

    weight: Number,

    allergies: [String],

    medicalHistory: [String],

    currentMedicines: [medicineSchema],

    emergencyContacts: [emergencyContactSchema],

qrToken: {
  type: String,
  unique: true,
  sparse: true,
},

qrGeneratedAt: {
  type: Date,
},

lastScannedAt: {
  type: Date,
},

    qrCode: {
      type: String,
      default: "",
    },

    profileImage: {
      type: String,
      default: "",
    },

    reports: [
  {
    fileName: String,
    fileUrl: String,
    uploadedAt: {
      type: Date,
      default: Date.now,
    },
  },
],

  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Patient", patientSchema);