import React from "react";

const SidebarRight = () => {
  const suggestions = [
    { name: "Rohit Kumar", role: "Frontend Developer" },
    { name: "Ananya Sharma", role: "UI/UX Designer" },
    { name: "Vikram Rao", role: "Full Stack Engineer" },
  ];

  const topics = ["#ReactJS", "#WebDevelopment", "#AI", "#NextJS", "#MongoDB"];

  return (
    <>
      <div className="card shadow-sm p-3 mb-3">
        <h6 className="fw-bold mb-3">Suggested People</h6>
        {suggestions.map((s, i) => (
          <div key={i} className="d-flex align-items-center mb-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
              alt="avatar"
              className="rounded-circle me-2 border"
              width="40"
              height="40"
            />
            <div>
              <p className="mb-0 fw-semibold">{s.name}</p>
              <small className="text-muted">{s.role}</small>
            </div>
          </div>
        ))}
      </div>

      <div className="card shadow-sm p-3">
        <h6 className="fw-bold mb-3">Trending Topics</h6>
        {topics.map((t, i) => (
          <p key={i} className="text-primary fw-semibold mb-1">{t}</p>
        ))}
      </div>
    </>
  );
};

export default SidebarRight;
