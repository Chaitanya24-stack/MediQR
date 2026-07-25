import { Routes, Route } from "react-router-dom";
import PublicPatient from "./pages/PublicPatient";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Patients from "./pages/Patients";
import QRScanner from "./pages/QRScanner";
import BloodBank from "./pages/BloodBank";
import Reports from "./pages/Reports";
import AIFoodRecommendation from "./pages/AIFoodRecommendation";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route
 path="/public/:qrToken"
 element={<PublicPatient/>}
/>
      <Route path="/patients" element={<Patients />} />
      <Route path="/scanner" element={<QRScanner />} />
      <Route path="/blood-bank" element={<BloodBank />} />
      <Route path="/reports" element={<Reports />} />
      <Route path="/ai-food" element={<AIFoodRecommendation />} />
    </Routes>
  );
}

export default App;