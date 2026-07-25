import { useState } from "react";
import api from "../services/api";

function QRScanner() {
  const token = localStorage.getItem("token");

  const [qr, setQr] = useState("");
const generateQR = async () => {
  try {
    const res = await api.post(
      "/qr/generate",
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      }
    );

    console.log(res.data);

    if (res.data.success) {
      setQr(res.data.data.qrImage);
      alert("QR Generated Successfully");
    }

  } catch (err) {
    console.log(err.response?.data);

    alert(
      err.response?.data?.message ||
      "QR Generation Failed"
    );
  }
};

  return (
    <div className="container mt-5">

      <div className="card shadow-lg p-4">

        <h2 className="text-primary">
          Patient QR Code
        </h2>

        <button
          className="btn btn-success mt-3"
          onClick={generateQR}
        >
          Generate QR Code
        </button>

        {qr && (
          <div className="text-center mt-4">

            <img
              src={qr}
              alt="Patient QR"
              style={{
                width: "250px",
              }}
            />

            <br />

            <a
              href={qr}
              download="PatientQR.png"
              className="btn btn-primary mt-3"
            >
              Download QR
            </a>

          </div>
        )}

      </div>

    </div>
  );
}

export default QRScanner;