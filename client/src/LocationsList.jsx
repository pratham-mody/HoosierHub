import React, { useEffect, useState } from "react";

const LocationsList = () => {
  const [locations, setLocations] = useState([]);

  useEffect(() => {
    fetch("/locations")
      .then((res) => res.json())
      .then((data) => setLocations(data))
      .catch((err) => console.error("Error fetching locations:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Locations</h1>
      {locations.length === 0 ? (
        <p>Loading locations...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "20px",
          }}
        >
          {locations.map((loc) => (
            <div
              key={loc.location_id}
              style={{
                background: "#f5f5f5",
                padding: "16px",
                borderRadius: "8px",
              }}
            >
              <h2 style={{ marginTop: 0 }}>{loc.building_name}</h2>
              <p>
                <strong>Room:</strong> {loc.room_number || "N/A"}
              </p>
              <p>
                <strong>Address:</strong> {loc.address || "N/A"}
              </p>
              <p>
                <strong>Capacity:</strong> {loc.capacity || "N/A"}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default LocationsList;
