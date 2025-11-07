import React from "react";

const SidebarLeft = () => {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="card shadow-sm p-3 text-center">
      <img
        src="https://cdn-icons-png.flaticon.com/512/847/847969.png"
        alt="avatar"
        className="rounded-circle mx-auto mb-2 border"
        width="80"
        height="80"
      />
      <h6 className="fw-bold mb-0">{user?.name}</h6>
      <p className="text-muted small">{user?.email}</p>
      <hr />
      <div className="text-start">
        <p className="mb-1 text-muted small">
          <strong>Connections:</strong> 34
        </p>
        <p className="mb-0 text-muted small">
          <strong>Posts:</strong> 10
        </p>
      </div>
    </div>
  );
};

export default SidebarLeft;
