const QRCode = require("qrcode");

const generateQRCode = async (data) => {
  const qrImage = await QRCode.toDataURL(data);

  return {
    qrData: data,
    qrImage,
  };
};

module.exports = generateQRCode;