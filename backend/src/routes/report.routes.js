const express = require("express");
const router = express.Router();

const { protect, authorize } = require("../middleware/auth.middleware");
const upload = require("../middleware/upload.middleware");
const {
  uploadReport,
  getMyReports,
} = require("../controllers/report.controller");

router.post(
  "/upload",
  protect,
  authorize("patient"),
  upload.single("report"),
  uploadReport
);
router.get(
  "/my",
  protect,
  authorize("patient"),
  getMyReports
);
module.exports = router;