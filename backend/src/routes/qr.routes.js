const express = require("express");

const router = express.Router();

const {
  protect,
} = require("../middleware/auth.middleware");

const {
  generateQR,
  scanQR,
} = require("../controllers/qr.controller");

router.post("/generate", protect, generateQR);
router.get(
  "/scan/:token",
  protect,
  scanQR
);
module.exports = router;