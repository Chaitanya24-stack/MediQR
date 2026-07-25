import { useState, useEffect } from "react";
import {
  uploadReport,
  getMyReports,
} from "../services/reportService";

function Reports() {
  const [file, setFile] = useState(null);
  const [reports, setReports] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    try {
      const res = await getMyReports();
      setReports(res.data);
    } catch (err) {
      console.error(err);
      alert("Failed to load reports.");
    }
  };

  const handleUpload = async () => {
    if (!file) {
      alert("Please select a report.");
      return;
    }

    try {
      setLoading(true);

      await uploadReport(file);

      alert("Report uploaded successfully.");

      setFile(null);

      document.getElementById("reportFile").value = "";

      await loadReports();
    } catch (err) {
      console.error(err);
      alert(
        err.response?.data?.message || "Upload failed."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mt-5">

      <div className="card shadow p-4">

        <h2 className="text-primary mb-4">
          📄 Medical Reports
        </h2>

        <input
          id="reportFile"
          type="file"
          className="form-control"
          onChange={(e) => setFile(e.target.files[0])}
        />

        <button
          className="btn btn-primary mt-3"
          onClick={handleUpload}
          disabled={loading}
        >
          {loading ? "Uploading..." : "Upload Report"}
        </button>

      </div>

      <div className="card shadow mt-4 p-4">

        <h3>Your Uploaded Reports</h3>

        {reports.length === 0 ? (
          <p className="text-muted">
            No reports uploaded yet.
          </p>
        ) : (
          <table className="table table-bordered mt-3">
            <thead>
              <tr>
                <th>#</th>
                <th>Report Name</th>
                <th>View</th>
              </tr>
            </thead>

            <tbody>
              {reports.map((report, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>

                  <td>{report.fileName}</td>

                  <td>
                    <a
                      href={`http://localhost:5000${report.fileUrl}`}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-success btn-sm"
                    >
                      View Report
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

      </div>

    </div>
  );
}

export default Reports;