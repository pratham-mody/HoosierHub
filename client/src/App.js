import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./Sidebar";
import EventsList from "./EventsList";
import DepartmentsList from "./DepartmentsList";
import LocationsList from "./LocationsList";
import RSVPsList from "./RSVPsList";
import EventDetail from "./EventDetail";
import AnalyticsDashboard from "./AnalyticsDashboard.jsx";


function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const sidebarWidthOpen = 260;
  const sidebarWidthClosed = 96; // a bit wider for the logo
  const contentMarginLeft = isSidebarOpen ? sidebarWidthOpen : sidebarWidthClosed;

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  return (
    <div
      style={{
        display: "flex",
        minHeight: "100vh",
        background: "#f7f3e8", // IU cream
      }}
    >
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />



      <div
        style={{
          marginLeft: contentMarginLeft,
          flex: 1,
          transition: "margin-left 0.3s ease",
        }}
      >
        <Routes>
          <Route path="/" element={<EventsList />} />
          <Route path="/departments" element={<DepartmentsList />} />
          <Route path="/locations" element={<LocationsList />} />
          <Route path="/rsvps" element={<RSVPsList />} />
          <Route path="/events/:id" element={<EventDetail />} />
          <Route path="/analytics" element={<AnalyticsDashboard />} />
        </Routes>
      </div>
    </div>
  );
}

export default App;
