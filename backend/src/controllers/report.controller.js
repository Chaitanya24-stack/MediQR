const reportService = require("../services/report.service");

const uploadReport = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Please upload a file.",
      });
    }

    const reports = await reportService.uploadReport(
      req.user._id,
      req.file
    );

    res.status(200).json({
      success: true,
      message: "Report uploaded successfully.",
      data: reports,
    });

  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
const getMyReports = async (req, res) => {
  try {
    const reports = await reportService.getMyReports(req.user._id);

    res.status(200).json({
      success: true,
      data: reports,
    });

  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  uploadReport,
  getMyReports,
};

