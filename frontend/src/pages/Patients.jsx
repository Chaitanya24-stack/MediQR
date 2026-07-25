import { useEffect, useState } from "react";
import { getMyProfile, updateProfile } from "../services/patientService";

function Patients() {
  const [patient, setPatient] = useState(null);
  const [editing, setEditing] = useState(false);

  const [formData, setFormData] = useState({
    height: "",
    weight: "",
    allergies: "",
    medicalHistory: "",
    currentMedicines: "",
    emergencyName: "",
    emergencyPhone: "",
  });

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const res = await getMyProfile();

      setPatient(res.data);

      setFormData({
        height: res.data.height || "",
        weight: res.data.weight || "",
        allergies: res.data.allergies?.join(", ") || "",
        medicalHistory: res.data.medicalHistory?.join(", ") || "",

        currentMedicines:
          res.data.currentMedicines
            ?.map((m) => m.name)
            .join(", ") || "",

        emergencyName:
          res.data.emergencyContacts?.[0]?.name || "",

        emergencyPhone:
          res.data.emergencyContacts?.[0]?.phone || "",
      });

    } catch (err) {
      console.log(err);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSave = async () => {
    try {

      await updateProfile({

        height: Number(formData.height),

        weight: Number(formData.weight),

        allergies: formData.allergies
          .split(",")
          .map((a) => a.trim()),

        medicalHistory: formData.medicalHistory
          .split(",")
          .map((a) => a.trim()),

        currentMedicines: [
          {
            name: formData.currentMedicines,
            dosage: "",
            frequency: "",
            duration: "",
          },
        ],

        emergencyContacts: [
          {
            name: formData.emergencyName,
            relationship: "Family",
            phone: formData.emergencyPhone,
          },
        ],

      });

      alert("Profile Updated Successfully");

      setEditing(false);

      loadProfile();

    } catch (err) {
      console.log(err);
      console.log(err.response);
      alert(err.response?.data?.message || "Update Failed");
    }
  };

  if (!patient) {
    return (
      <div className="p-10 text-xl">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-4xl mx-auto bg-white shadow-xl rounded-xl p-8">

        <h1 className="text-3xl font-bold text-blue-700 mb-6">
          Patient Profile
        </h1>

        <div className="grid grid-cols-2 gap-6">

          <div>
            <label className="font-bold">Name</label>
            <input
              value={patient.user.name}
              disabled
              className="border rounded w-full p-2 mt-1 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-bold">Email</label>
            <input
              value={patient.user.email}
              disabled
              className="border rounded w-full p-2 mt-1 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-bold">Blood Group</label>
            <input
              value={patient.bloodGroup}
              disabled
              className="border rounded w-full p-2 mt-1 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-bold">Gender</label>
            <input
              value={patient.gender}
              disabled
              className="border rounded w-full p-2 mt-1 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-bold">Date of Birth</label>
            <input
              value={new Date(patient.dateOfBirth).toLocaleDateString()}
              disabled
              className="border rounded w-full p-2 mt-1 bg-gray-100"
            />
          </div>

          <div>
            <label className="font-bold">Height (cm)</label>
            <input
              type="number"
              name="height"
              value={formData.height}
              disabled={!editing}
              onChange={handleChange}
              className="border rounded w-full p-2 mt-1"
            />
          </div>

          <div>
            <label className="font-bold">Weight (kg)</label>
            <input
              type="number"
              name="weight"
              value={formData.weight}
              disabled={!editing}
              onChange={handleChange}
              className="border rounded w-full p-2 mt-1"
            />
          </div>

        </div>

        <div className="mt-6">

          <label className="font-bold">
            Allergies
          </label>

          <textarea
            rows="3"
            name="allergies"
            value={formData.allergies}
            disabled={!editing}
            onChange={handleChange}
            className="border rounded w-full p-2 mt-1"
          />

        </div>

        <div className="mt-6">

          <label className="font-bold">
            Medical History
          </label>

          <textarea
            rows="3"
            name="medicalHistory"
            value={formData.medicalHistory}
            disabled={!editing}
            onChange={handleChange}
            className="border rounded w-full p-2 mt-1"
          />

        </div>

        <div className="mt-6">

          <label className="font-bold">
            Current Medicines
          </label>

          <textarea
            rows="2"
            name="currentMedicines"
            value={formData.currentMedicines}
            disabled={!editing}
            onChange={handleChange}
            className="border rounded w-full p-2 mt-1"
          />

        </div>

        <div className="grid grid-cols-2 gap-6 mt-6">

          <div>

            <label className="font-bold">
              Emergency Contact
            </label>

            <input
              type="text"
              name="emergencyName"
              value={formData.emergencyName}
              disabled={!editing}
              onChange={handleChange}
              className="border rounded w-full p-2 mt-1"
            />

          </div>

          <div>

            <label className="font-bold">
              Emergency Phone
            </label>

            <input
              type="text"
              name="emergencyPhone"
              value={formData.emergencyPhone}
              disabled={!editing}
              onChange={handleChange}
              className="border rounded w-full p-2 mt-1"
            />

          </div>

        </div>

        <div className="mt-8">

          {!editing ? (

            <button
              onClick={() => setEditing(true)}
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg"
            >
              Edit Profile
            </button>

          ) : (

            <button
              onClick={handleSave}
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-lg"
            >
              Save Changes
            </button>

          )}

        </div>

      </div>

    </div>
  );
}

export default Patients;