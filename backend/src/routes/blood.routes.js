const express = require("express");
const router = express.Router();

const { getNearbyBlood } = require("../controllers/blood.controller");

router.get("/nearby", getNearbyBlood);

module.exports = router;