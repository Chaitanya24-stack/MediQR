const express = require("express");
const router = express.Router();

const {
  protect,
  authorize,
} = require("../middleware/auth.middleware");

router.get("/profile", protect, (req, res) => {
  res.json({
    success: true,
    user: req.user,
  });
});

router.get(
  "/doctor",
  protect,
  authorize("doctor"),
  (req, res) => {
    res.json({
      success: true,
      message: "Welcome Doctor!",
    });
  }
);

module.exports = router;