const express = require("express");

const router = express.Router();

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");


const {
  createPatientProfile,
  getMyProfile,
  updatePatientProfile,
   updateLocation,
} = require("../controllers/patient.controller");

router.post(
  "/create",
  protect,
  authorize("patient"),
  createPatientProfile
);
router.get(
  "/me",
  protect,
  authorize("patient"),
  getMyProfile
);
router.put(
  "/update",
  protect,
  authorize("patient"),
  updatePatientProfile
);
router.put(
  "/location",
  protect,
  updateLocation
);
router.get("/test", (req, res) => {
  res.json({
    success: true,
    message: "Patient route working"
  });
});
module.exports = router;