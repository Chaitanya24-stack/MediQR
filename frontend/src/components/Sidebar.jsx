import { NavLink } from "react-router-dom";

function Sidebar() {
  const menuItems = [
    {
      name: "Dashboard",
      path: "/dashboard",
      icon: "📊",
    },
    {
      name: "Patients",
      path: "/patients",
      icon: "👨‍⚕️",
    },
    {
      name: "QR Scanner",
      path: "/scanner",
      icon: "📷",
    },
    {
      name: "Blood Bank",
      path: "/blood-bank",
      icon: "🩸",
    },
    {
      name: "Reports",
      path: "/reports",
      icon: "📄",
    },
    {
      name: "AI Food",
      path: "/ai-food",
      icon: "🤖",
    },
  ];

  return (
    <div
      className="bg-dark text-white p-3"
      style={{
        width: "250px",
        minHeight: "100vh",
      }}
    >
      <h4 className="text-center mb-4">
        MediQR
      </h4>

      <div className="nav flex-column">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            className={({ isActive }) =>
              `nav-link text-white rounded mb-2 ${
                isActive ? "bg-primary" : ""
              }`
            }
          >
            <span className="me-2">{item.icon}</span>
            {item.name}
          </NavLink>
        ))}
      </div>
    </div>
  );
}

export default Sidebar;