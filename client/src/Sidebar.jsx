import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar = ({ isOpen, toggleSidebar }) => {
  const sidebarWidth = isOpen ? 260 : 96;

  const baseLinkStyle = {
    color: "white",
    textDecoration: "none",
    padding: "10px 14px",
    borderRadius: "6px",
    fontWeight: 500,
    display: "flex",
    alignItems: "center",
    justifyContent: "flex-start",
    transition: "background-color 0.2s ease, color 0.2s ease",
  };

  const activeStyle = {
    backgroundColor: "#540000",
  };

  const makeLinkStyle = (isActive) => ({
    ...baseLinkStyle,
    ...(isActive ? activeStyle : {}),
  });

  return (
    <div
      style={{
        width: sidebarWidth,
        height: "100vh",
        background: "#7a0000", // darker crimson
        color: "white",
        padding: "16px 12px",
        position: "fixed",
        left: 0,
        top: 0,
        display: "flex",
        flexDirection: "column",
        transition: "width 0.3s ease",
        boxSizing: "border-box",
      }}
    >
      {/* Header with IU logo + title / or logo only */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: isOpen ? "flex-start" : "center",
          gap: isOpen ? "10px" : "0",
        }}
      >
        <img
          src="/iu-logo.png"
          alt="IU Logo"
          style={{
            width: 40,
            height: 40,
            borderRadius: 4,
            background: "white",
            padding: 4,
            boxSizing: "border-box",
          }}
        />

        {isOpen && (
          <div>
            <h1 style={{ margin: 0, fontSize: "22px" }}>HoosierHub</h1>
            <p style={{ margin: 0, fontSize: "11px", opacity: 0.9 }}>
              IU Events &amp; Engagement
            </p>
          </div>
        )}
      </div>

      {/* Toggle button */}
      <div
        style={{
          marginTop: "14px",
          display: "flex",
          justifyContent: isOpen ? "flex-end" : "center",
        }}
      >
        <button
          onClick={toggleSidebar}
          style={{
            border: "none",
            background: "#540000",
            color: "white",
            cursor: "pointer",
            fontSize: "16px",
            width: 32,
            height: 32,
            borderRadius: "50%",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
          aria-label="Toggle sidebar"
        >
          {isOpen ? "⮜" : "⮞"}
        </button>
      </div>

      {/* Nav links only when open */}
      {isOpen && (
        <nav
          style={{
            marginTop: "24px",
            display: "flex",
            flexDirection: "column",
            gap: "10px",
          }}
        >
          <NavLink
            to="/"
            end
            style={({ isActive }) => makeLinkStyle(isActive)}
          >
            Events
          </NavLink>

          <NavLink
            to="/departments"
            style={({ isActive }) => makeLinkStyle(isActive)}
          >
            Departments
          </NavLink>

          <NavLink
            to="/locations"
            style={({ isActive }) => makeLinkStyle(isActive)}
          >
            Locations
          </NavLink>

          <NavLink
            to="/rsvps"
            style={({ isActive }) => makeLinkStyle(isActive)}
          >
            RSVPs
          </NavLink>

          <NavLink
            to="/analytics"
            style={({ isActive }) => makeLinkStyle(isActive)}

          >
            Analytics
          </NavLink>

        </nav>
      )}
    </div>
  );
};

export default Sidebar;
