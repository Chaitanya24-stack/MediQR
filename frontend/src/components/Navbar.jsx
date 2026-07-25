import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const user = JSON.parse(localStorage.getItem("user"));

  const logout = () => {
  console.log("Logout clicked");

  localStorage.removeItem("token");
  localStorage.removeItem("user");

  console.log("Token after logout:", localStorage.getItem("token"));

  navigate("/", { replace: true });
};

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
      <div className="container-fluid">

        <span
          className="navbar-brand fw-bold"
          style={{ cursor: "pointer" }}
          onClick={() => navigate("/dashboard")}
        >
          🏥 MediQR
        </span>

        <div className="ms-auto d-flex align-items-center">

          <span className="text-white me-3">
            Welcome,
            <strong> {user?.name || "User"}</strong>
          </span>

          <button
  className="btn btn-light btn-sm"
  onClick={() => alert("Button Clicked")}
>
  TEST LOGOUT
</button>

        </div>

      </div>
    </nav>
  );
}

export default Navbar;