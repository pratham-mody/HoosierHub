import React, { useEffect, useState } from "react";

const DepartmentsList = () => {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    fetch("/departments")
      .then((res) => res.json())
      .then((data) => setDepartments(data))
      .catch((err) => console.error("Error fetching departments:", err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Departments</h1>
      {departments.length === 0 ? (
        <p>Loading departments...</p>
      ) : (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(2, 1fr)",
            gap: "20px",
          }}
        >
          {departments.map((dept) => (
            <div
              key={dept.department_id}
              style={{
                background: "#f5f5f5",
                padding: "16px",
                borderRadius: "8px",
              }}
            >
              <h2 style={{ marginTop: 0 }}>{dept.department_name}</h2>
              <p>
                <strong>Email:</strong> {dept.contact_email || "N/A"}
              </p>
              <p>
                <strong>Phone:</strong> {dept.phone || "N/A"}
              </p>
              <p>
                <strong>Website:</strong>{" "}
                {dept.website ? (
                  <a href={dept.website} target="_blank" rel="noreferrer">
                    {dept.website}
                  </a>
                ) : (
                  "N/A"
                )}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default DepartmentsList;
