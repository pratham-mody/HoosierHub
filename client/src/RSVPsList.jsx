import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const RSVPsList = () => {
  const [rsvps, setRsvps] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    setLoading(true);
    fetch("/rsvps")
      .then((res) => res.json())
      .then((data) => setRsvps(data))
      .catch((err) => console.error("Error fetching RSVPs:", err))
      .finally(() => setLoading(false));
  }, []);

  // Simple stats from the RSVP list
  const total = rsvps.length;
  const confirmed = rsvps.filter((r) => r.rsvp_status === "Confirmed").length;
  const pendingAttendance = rsvps.filter(
    (r) => r.attendance_status === "Pending"
  ).length;

  const handleEventClick = (eventId) => {
    if (!eventId) return;
    navigate(`/events/${eventId}`);
  };

  return (
    <div style={{ padding: "24px 32px" }}>
      <h1 style={{ marginTop: 0 }}>RSVPs</h1>

      {/* Summary bar */}
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "12px",
          marginBottom: "16px",
          fontSize: "14px",
        }}
      >
        <span
          style={{
            padding: "6px 10px",
            borderRadius: "999px",
            backgroundColor: "#222",
            color: "white",
            fontWeight: 600,
          }}
        >
          Total RSVPs: {total}
        </span>
        <span
          style={{
            padding: "6px 10px",
            borderRadius: "999px",
            backgroundColor: "#1b5e20",
            color: "white",
            fontWeight: 600,
          }}
        >
          Confirmed: {confirmed}
        </span>
        <span
          style={{
            padding: "6px 10px",
            borderRadius: "999px",
            backgroundColor: "#b26a00",
            color: "white",
            fontWeight: 600,
          }}
        >
          Attendance pending: {pendingAttendance}
        </span>
      </div>

      {loading ? (
        <p>Loading RSVPs...</p>
      ) : rsvps.length === 0 ? (
        <p>No RSVPs found.</p>
      ) : (
        <div
          style={{
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 4px 12px rgba(0,0,0,0.18)",
            backgroundColor: "white",
          }}
        >
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              fontSize: "14px",
            }}
          >
            <thead
              style={{
                backgroundColor: "#f2ede2",
                textAlign: "left",
              }}
            >
              <tr>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid #ddd" }}>
                  Event
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid #ddd" }}>
                  User
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid #ddd" }}>
                  Status
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid #ddd" }}>
                  Attendance
                </th>
                <th style={{ padding: "10px 12px", borderBottom: "1px solid #ddd" }}>
                  Date
                </th>
              </tr>
            </thead>
            <tbody>
              {rsvps.map((row) => (
                <tr key={row.rsvp_id}>
                  {/* Clickable event cell */}
                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #eee",
                      cursor: "pointer",
                      color: "#990000",
                      fontWeight: 500,
                    }}
                    onClick={() => handleEventClick(row.event_id)}
                    title="View event details"
                  >
                    {row.event_title}
                  </td>

                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {row.user_name} ({row.user_email})
                  </td>

                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {row.rsvp_status}
                  </td>

                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {row.attendance_status}
                  </td>

                  <td
                    style={{
                      padding: "8px 12px",
                      borderBottom: "1px solid #eee",
                    }}
                  >
                    {row.rsvp_date}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default RSVPsList;
