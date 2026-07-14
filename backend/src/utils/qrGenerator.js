const QRCode = require("qrcode");

const generateQRCode = async (token) => {
  const qrData = `${process.env.APP_URL}/api/qr/scan/${token}`;

  const qrImage = await QRCode.toDataURL(qrData);

  return {
    qrData,
    qrImage,
  };
};

module.exports = generateQRCode;