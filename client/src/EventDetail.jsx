import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

const EventDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setLoading(true);
    setError("");

    fetch(`/events/${id}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error(`Event ${id} not found`);
        }
        return res.json();
      })
      .then((data) => {
        setEvent(data);
      })
      .catch((err) => {
        console.error("Error fetching event detail:", err);
        setError("Event not found or error loading event.");
      })
      .finally(() => setLoading(false));
  }, [id]);

  const handleBack = () => {
    navigate("/");
  };

  if (loading) {
    return (
      <div style={{ padding: "24px 32px" }}>
        <button
          onClick={handleBack}
          style={{
            marginBottom: "16px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          ⟵ Back to Events
        </button>
        <p>Loading event details...</p>
      </div>
    );
  }

  if (error || !event) {
    return (
      <div style={{ padding: "24px 32px" }}>
        <button
          onClick={handleBack}
          style={{
            marginBottom: "16px",
            padding: "8px 12px",
            borderRadius: "6px",
            border: "1px solid #ccc",
            backgroundColor: "white",
            cursor: "pointer",
          }}
        >
          ⟵ Back to Events
        </button>
        <h1>Event Details</h1>
        <p style={{ color: "#b00020" }}>{error || "Event not found."}</p>
      </div>
    );
  }

  // Fields based on your joined /events/<id> output (from your screenshot):
  // title, description, category, status, event_date, start_time, end_time,
  // max_attendees, created_at, updated_at,
  // department_name, department_email,
  // building_name, room_number, address, capacity
  const {
    title,
    description,
    category,
    status,
    event_date,
    start_time,
    end_time,
    max_attendees,
    created_at,
    updated_at,
    department_name,
    department_email,
    building_name,
    room_number,
    address,
    capacity,
  } = event;

  return (
    <div style={{ padding: "24px 32px" }}>
      <button
        onClick={handleBack}
        style={{
          marginBottom: "16px",
          padding: "8px 12px",
          borderRadius: "6px",
          border: "1px solid #ccc",
          backgroundColor: "white",
          cursor: "pointer",
        }}
      >
        ⟵ Back to Events
      </button>

      <div
        style={{
          backgroundColor: "#222",
          color: "white",
          borderRadius: "16px",
          padding: "24px 28px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.45)",
          maxWidth: "980px",
        }}
      >
        <h1 style={{ marginTop: 0, marginBottom: "8px" }}>{title}</h1>

        <p
          style={{
            marginTop: 0,
            marginBottom: "18px",
            fontSize: "15px",
            maxWidth: "760px",
          }}
        >
          {description}
        </p>

        {/* Top meta row */}
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "18px",
            fontSize: "14px",
          }}
        >
          <span
            style={{
              padding: "4px 10px",
              borderRadius: "999px",
              backgroundColor: "#990000",
              fontWeight: 600,
            }}
          >
            {category}
          </span>
          <span
            style={{
              padding: "4px 10px",
              borderRadius: "999px",
              backgroundColor:
                status === "Active" ? "#1b5e20" : "#6d4c41",
              fontWeight: 600,
            }}
          >
            {status}
          </span>
          <span>
            <strong>Date:</strong> {event_date}
          </span>
          <span>
            <strong>Time:</strong> {start_time} – {end_time}
          </span>
          {max_attendees && (
            <span>
              <strong>Max attendees:</strong> {max_attendees}
            </span>
          )}
        </div>

        {/* Two-column detail layout */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "minmax(0, 2fr) minmax(0, 2fr)",
            gap: "24px",
            marginTop: "8px",
          }}
        >
          {/* Left: Department & organizer info */}
          <div>
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Department
            </h2>
            <p style={{ margin: "4px 0" }}>
              <strong>Name:</strong> {department_name}
            </p>
            <p style={{ margin: "4px 0" }}>
              <strong>Contact:</strong>{" "}
              <a
                href={`mailto:${department_email}`}
                style={{ color: "#ffcc80" }}
              >
                {department_email}
              </a>
            </p>
          </div>

          {/* Right: Location info */}
          <div>
            <h2 style={{ fontSize: "18px", marginBottom: "8px" }}>
              Location
            </h2>
            <p style={{ margin: "4px 0" }}>
              <strong>Building:</strong> {building_name}
            </p>
            <p style={{ margin: "4px 0" }}>
              <strong>Room:</strong> {room_number}
            </p>
            <p style={{ margin: "4px 0" }}>
              <strong>Address:</strong> {address}
            </p>
            {capacity && (
              <p style={{ margin: "4px 0" }}>
                <strong>Room capacity:</strong> {capacity}
              </p>
            )}
          </div>
        </div>

        {/* Audit / meta info */}
        <div
          style={{
            marginTop: "20px",
            paddingTop: "12px",
            borderTop: "1px solid rgba(255,255,255,0.18)",
            fontSize: "12px",
            color: "rgba(255,255,255,0.75)",
          }}
        >
          <p style={{ margin: "3px 0" }}>
            <strong>Created at:</strong> {created_at}
          </p>
          <p style={{ margin: "3px 0" }}>
            <strong>Last updated:</strong> {updated_at}
          </p>
        </div>
      </div>
    </div>
  );
};

export default EventDetail;
