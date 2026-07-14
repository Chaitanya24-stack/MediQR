const bloodService = require("../services/blood.service");

const getNearbyBlood = async (req, res) => {
  try {
    let { lat, lng, bloodGroup } = req.query;

if (bloodGroup) {
  bloodGroup = bloodGroup.trim().replace(" ", "+");
}
    if (!lat || !lng || !bloodGroup) {
      return res.status(400).json({
        success: false,
        message: "lat, lng and bloodGroup are required.",
      });
    }

    const result = await bloodService.getNearbyBloodBanks(
      lat,
      lng,
      bloodGroup
    );

    res.json({
      success: true,
      count: result.length,
      data: result,
    });

  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  getNearbyBlood,
};