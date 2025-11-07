import React from "react";
import { Link, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light shadow-sm">
      <div className="container">
        <Link className="navbar-brand fw-bold" to="/feed">
          <span style={{ color: "#0A66C2" }}>Linked</span>In Clone
        </Link>
        <div className="ms-auto d-flex align-items-center">
         
          <Link to="/profile" className="nav-link fw-semibold">
            Profile
          </Link>
          <span className="mx-3 text-muted">{user?.name}</span>
          <button className="btn btn-outline-danger btn-sm" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
