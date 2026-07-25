import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../services/api";
import {
  FaUserInjured,
  FaQrcode,
  FaTint,
  FaRobot,
  FaFileMedical,
  FaSignOutAlt,
} from "react-icons/fa";
const cards = [
  {
    title: "Patients",
    description: "Create and manage patient profile.",
    icon: <FaUserInjured className="text-4xl text-blue-600" />,
    link: "/patients",
    color: "bg-blue-50",
  },
  {
    title: "QR Scanner",
    description: "Scan patient QR code.",
    icon: <FaQrcode className="text-4xl text-green-600" />,
    link: "/scanner",
    color: "bg-green-50",
  },
  {
    title: "Blood Bank",
    description: "Find nearby blood banks.",
    icon: <FaTint className="text-4xl text-red-600" />,
    link: "/blood-bank",
    color: "bg-red-50",
  },
  {
    title: "AI Food",
    description: "Personalized diet recommendations.",
    icon: <FaRobot className="text-4xl text-purple-600" />,
    link: "/ai-food",
    color: "bg-purple-50",
  },
  {
    title: "Reports",
    description: "Upload and view medical reports.",
    icon: <FaFileMedical className="text-4xl text-orange-600" />,
    link: "/reports",
    color: "bg-orange-50",
  },
];

function Dashboard() {
  const [patient, setPatient] = useState(null);
useEffect(() => {
  const loadProfile = async () => {
    try {
      const res = await API.get("/patient/me");
      setPatient(res.data.data);
    } catch (err) {
      console.log(err);
    }
  };

  loadProfile();
}, []);
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-blue-700 text-white shadow-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-8 py-5">
          <div>
            <h1 className="text-3xl font-bold">🏥 MediQR Dashboard</h1>
            <p className="text-blue-100 mt-1">
              Smart Emergency Healthcare System
            </p>
          </div>

          <button className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition">
            <FaSignOutAlt />
            Logout
          </button>
        </div>
      </div>

      {/* Welcome */}
      <div className="max-w-7xl mx-auto px-8 mt-8">
        <div className="bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold">
            Welcome, {patient?.user?.name || "Patient"} 👋
          </h2>

          <p className="text-gray-500 mt-2">
            Role: <span className="font-semibold text-blue-600">{patient?.user?.role || "Patient"}</span>
          </p>
        </div>
      </div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto px-8 py-8">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {cards.map((card) => (
            <div
              key={card.title}
              className={`${card.color} rounded-xl shadow-lg p-6 hover:shadow-2xl transition duration-300`}
            >
              <div className="mb-4">{card.icon}</div>

              <h3 className="text-xl font-bold mb-2">
                {card.title}
              </h3>

              <p className="text-gray-600 mb-5">
                {card.description}
              </p>

              <Link
                to={card.link}
                className="inline-block bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Open
              </Link>
            </div>
          ))}

        </div>

      </div>

    </div>
  );
}

export default Dashboard;