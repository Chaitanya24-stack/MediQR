import { useState, useEffect } from "react";
import { getFoodRecommendation } from "../services/aiService";
import { getMyProfile } from "../services/patientService";
function AIFoodRecommendation() {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    gender: "",
    height: "",
    weight: "",
    bloodGroup: "",
    disease: "",
    allergies: "",
    medications: "",
  });

  const [recommendation, setRecommendation] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };
useEffect(() => {
  loadProfile();
}, []);

const loadProfile = async () => {
  try {
    const res = await getMyProfile();

    console.log("PROFILE RESPONSE:", res);

    const patient = res.data;

    console.log("PATIENT:", patient);

    setFormData({
      name: patient.user?.name || "",
      age: calculateAge(patient.dateOfBirth),
      gender: patient.gender || "",
      height: patient.height || "",
      weight: patient.weight || "",
      bloodGroup: patient.bloodGroup || "",
      disease: patient.medicalHistory?.join(", ") || "",
      allergies: patient.allergies?.join(", ") || "",
      medications:
        patient.currentMedicines?.map((m) => m.name).join(", ") || "",
    });

  } catch (err) {
    console.log(err);
  }
};
  const handleGenerate = async () => {
  console.log("FORM DATA:", formData);

  try {
    setLoading(true);

    console.log("Sending:", formData);

const res = await getFoodRecommendation(formData);

    console.log(res);

    setRecommendation(res.recommendation);
  } catch (err) {
    console.log(err.response?.data);
    alert(JSON.stringify(err.response?.data));
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="container py-5">

      <div className="card shadow border-0">

        <div className="card-body">

          <h2 className="text-primary mb-4">
            🤖 AI Food Recommendation
          </h2>

          <div className="row">

            <div className="col-md-6 mb-3">
              <label>Name</label>
              <input
                className="form-control"
                name="name"
                value={formData.name}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Age</label>
              <input
                type="number"
                className="form-control"
                name="age"
                value={formData.age}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Gender</label>
              <select
                className="form-select"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="">Select</option>
                <option>Male</option>
                <option>Female</option>
              </select>
            </div>

            <div className="col-md-6 mb-3">
              <label>Blood Group</label>
              <select
                className="form-select"
                name="bloodGroup"
                value={formData.bloodGroup}
                onChange={handleChange}
              >
                <option value="">Select</option>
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

            <div className="col-md-6 mb-3">
              <label>Height (cm)</label>
              <input
                type="number"
                className="form-control"
                name="height"
                value={formData.height}
                onChange={handleChange}
              />
            </div>

            <div className="col-md-6 mb-3">
              <label>Weight (kg)</label>
              <input
                type="number"
                className="form-control"
                name="weight"
                value={formData.weight}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-3">
              <label>Disease</label>
              <input
                className="form-control"
                name="disease"
                value={formData.disease}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-3">
              <label>Allergies</label>
              <input
                className="form-control"
                name="allergies"
                value={formData.allergies}
                onChange={handleChange}
              />
            </div>

            <div className="col-12 mb-4">
              <label>Current Medications</label>
              <input
                className="form-control"
                name="medications"
                value={formData.medications}
                onChange={handleChange}
              />
            </div>

          </div>

          <button
            className="btn btn-primary"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading
              ? "Generating..."
              : "Generate Recommendation"}
          </button>

        </div>

      </div>

      {recommendation && (

        <div className="card shadow mt-4 border-0">

          <div className="card-body">

            <h3 className="text-success mb-3">
              🥗 Personalized Diet Plan
            </h3>

            <p><strong>🍳 Breakfast:</strong> {recommendation.breakfast}</p>

            <p><strong>🍛 Lunch:</strong> {recommendation.lunch}</p>

            <p><strong>🍽 Dinner:</strong> {recommendation.dinner}</p>

            <p><strong>🥜 Healthy Snacks:</strong> {recommendation.healthySnacks}</p>

            <p><strong>💧 Hydration:</strong> {recommendation.hydration}</p>

            <p><strong>🚫 Foods To Avoid:</strong> {recommendation.foodsToAvoid}</p>

            <p><strong>🏃 Lifestyle Tips:</strong> {recommendation.lifestyleTips}</p>

            <hr />

            <small className="text-muted">
              {recommendation.disclaimer}
            </small>

          </div>

        </div>

      )}

    </div>
  );
}

export default AIFoodRecommendation;