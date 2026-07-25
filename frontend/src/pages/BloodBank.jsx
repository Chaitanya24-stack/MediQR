import { useState } from "react";
import { getNearbyBloodBanks } from "../services/bloodService";

function BloodBank() {
  const [bloodGroup, setBloodGroup] = useState("B+");
  const [bloodBanks, setBloodBanks] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = () => {
    if (!navigator.geolocation) {
      alert("Geolocation is not supported by your browser.");
      return;
    }

    setLoading(true);

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        try {
          const lat = position.coords.latitude;
          const lng = position.coords.longitude;

          const response = await getNearbyBloodBanks(
            lat,
            lng,
            bloodGroup
          );

          setBloodBanks(response.data || []);
        } catch (error) {
          console.error(error);
          alert("Unable to fetch nearby blood banks.");
        } finally {
          setLoading(false);
        }
      },
      () => {
        alert("Please allow location permission.");
        setLoading(false);
      }
    );
  };

  return (
    <div className="container py-5">

      <div className="text-center mb-4">
        <h2 className="text-danger fw-bold">
          🩸 Nearby Blood Banks
        </h2>
        <p className="text-muted">
          Search nearby blood banks based on your current location.
        </p>
      </div>

      <div className="card shadow border-0 mb-4">
        <div className="card-body">

          <div className="row g-3 align-items-end">

            <div className="col-md-5">
              <label className="form-label fw-bold">
                Select Blood Group
              </label>

              <select
                className="form-select"
                value={bloodGroup}
                onChange={(e) => setBloodGroup(e.target.value)}
              >
                <option>A+</option>
                <option>A-</option>
                <option>B+</option>
                <option>B-</option>
                <option>AB+</option>
                <option>AB-</option>
                <option>O+</option>
                <option>O-</option>
              </select>
            </div>

            <div className="col-md-4">
              <button
                className="btn btn-danger w-100"
                onClick={handleSearch}
                disabled={loading}
              >
                {loading ? "Searching..." : "🔍 Find Nearby Blood Banks"}
              </button>
            </div>

          </div>

        </div>
      </div>

      {loading && (
        <div className="alert alert-info text-center">
          Searching nearby blood banks...
        </div>
      )}

      {!loading && bloodBanks.length > 0 && (
        <div className="mb-3">
          <h5 className="text-success">
            {bloodBanks.length} Blood Bank(s) Found
          </h5>
        </div>
      )}

      {!loading && bloodBanks.length === 0 && (
        <div className="alert alert-warning text-center">
          No nearby blood banks found for the selected blood group.
        </div>
      )}

      <div className="row">

        {bloodBanks.map((bank, index) => (

          <div className="col-lg-6 mb-4" key={index}>

            <div
              className="card shadow-sm border-0 h-100"
              style={{ borderLeft: "6px solid #dc3545" }}
            >
              <div className="card-body">

                <h4 className="text-danger fw-bold mb-3">
                  🏥 {bank.name}
                </h4>

                <p className="mb-2">
                  <strong>📍 Address</strong><br />
                  {bank.address}
                </p>

                <p className="mb-2">
                  <strong>📞 Phone</strong><br />
                  {bank.phone}
                </p>

                <div className="d-flex justify-content-between align-items-center mt-3">

                  <span className="badge bg-success fs-6">
                    🩸 {bank.availableUnits} Units Available
                  </span>

                  <span className="badge bg-primary fs-6">
                    📍 {bank.distance}
                  </span>

                </div>

              </div>
            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default BloodBank;