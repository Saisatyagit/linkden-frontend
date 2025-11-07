import React from "react";

const Profile = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="container mt-5">
      <div className="card shadow-lg border-0 rounded-3">
        {/* Profile Banner */}
        <div
          className="bg-primary rounded-top position-relative"
          style={{
            height: "160px",
            backgroundImage:
              "linear-gradient(135deg, #0a66c2 0%, #004182 100%)",
          }}
        >
          <img
            src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
            alt="avatar"
            className="rounded-circle border border-3 border-white position-absolute top-100 start-50 translate-middle"
            style={{
              width: "130px",
              height: "130px",
              backgroundColor: "white",
            }}
          />
        </div>

        {/* Profile Details */}
        <div className="card-body text-center mt-5">
          <h4 className="fw-bold mb-0 text-dark">{user?.name}</h4>
          <p className="text-muted mb-1">{user?.email}</p>
          <p className="text-muted small mb-3">
            Frontend Developer • India 🇮🇳
          </p>
          <button className="btn btn-primary btn-sm rounded-pill px-4">
            Edit Profile
          </button>
        </div>

        {/* About Section */}
        <div className="border-top px-4 py-3">
          <h6 className="fw-bold text-secondary mb-2">About</h6>
          <p className="text-muted small mb-0">
            Passionate about building modern web apps using React, Node.js, and
            MongoDB. Constant learner and problem-solver dedicated to building
            user-friendly products.
          </p>
        </div>

        {/* Stats Section */}
        <div className="border-top px-4 py-3">
          <h6 className="fw-bold text-secondary mb-3">Profile Stats</h6>
          <div className="row text-center">
            <div className="col">
              <h6 className="fw-bold text-primary mb-0">34</h6>
              <p className="text-muted small mb-0">Connections</p>
            </div>
            <div className="col">
              <h6 className="fw-bold text-primary mb-0">10</h6>
              <p className="text-muted small mb-0">Posts</p>
            </div>
            <div className="col">
              <h6 className="fw-bold text-primary mb-0">5</h6>
              <p className="text-muted small mb-0">Projects</p>
            </div>
          </div>
        </div>

        {/* Contact Info */}
        <div className="border-top px-4 py-3">
          <h6 className="fw-bold text-secondary mb-2">Contact Info</h6>
          <p className="text-muted small mb-0">
            📧 <strong>Email:</strong> {user?.email}
          </p>
          <p className="text-muted small mb-0">
            🌐 <strong>Portfolio:</strong> www.linkedinclone.com/{user?.name}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Profile;
