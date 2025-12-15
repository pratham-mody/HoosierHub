// client/src/AnalyticsDashboard.jsx
import React, { useEffect, useState } from "react";
import {
  fetchAnalyticsSummary,
  fetchAnalyticsByCategory,
  fetchAnalyticsRsvpsByStatus,
  fetchAnalyticsAttendanceStatus,
  fetchAnalyticsPopularLocations,
} from "./api";

const styles = {
  page: {
    padding: "2.5rem 3rem",
    backgroundColor: "#f6efe5", // IU cream
    minHeight: "100vh",
    color: "#111111",
  },
  title: {
    fontSize: "2.3rem",
    fontWeight: 700,
    marginBottom: "1.5rem",
  },
  section: {
    marginBottom: "2rem",
  },
  sectionTitle: {
    fontSize: "1.3rem",
    fontWeight: 600,
    marginBottom: "0.75rem",
  },
  cardGrid: {
    display: "flex",
    flexWrap: "wrap",
    gap: "1.25rem",
    marginTop: "0.5rem",
  },
  statCard: {
    minWidth: 180,
    padding: "1rem 1.25rem",
    borderRadius: "0.9rem",
    backgroundColor: "#111111",
    color: "#f6efe5",
    boxShadow: "0 10px 24px rgba(0,0,0,0.35)",
  },
  statLabel: {
    fontSize: "0.8rem",
    opacity: 0.85,
    marginBottom: "0.35rem",
    textTransform: "uppercase",
    letterSpacing: "0.08em",
  },
  statValue: {
    fontSize: "1.7rem",
    fontWeight: 700,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "2fr 2fr",
    gap: "1.75rem",
  },
  column: {
    display: "flex",
    flexDirection: "column",
    gap: "1.5rem",
  },
  tableCard: {
    backgroundColor: "#111111",
    borderRadius: "0.9rem",
    padding: "1rem 1.25rem",
    boxShadow: "0 8px 20px rgba(0,0,0,0.35)",
    overflowX: "auto",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "0.9rem",
    color: "#f6efe5",
  },
  th: {
    padding: "0.5rem 0.75rem",
    textAlign: "left",
    fontWeight: 600,
    borderBottom: "1px solid rgba(255,255,255,0.2)",
  },
  td: {
    padding: "0.5rem 0.75rem",
    textAlign: "left",
  },
  error: {
    color: "#b00020",
    marginTop: "0.5rem",
  },
};

export default function AnalyticsDashboard() {
  const [summary, setSummary] = useState(null);
  const [byCategory, setByCategory] = useState([]);
  const [rsvpStatus, setRsvpStatus] = useState([]);
  const [attendanceStatus, setAttendanceStatus] = useState([]);
  const [popularLocations, setPopularLocations] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadAnalytics() {
      try {
        setLoading(true);
        setError(null);

        const [
          summaryData,
          categoryData,
          rsvpStatusData,
          attendanceStatusData,
          popularLocationsData,
        ] = await Promise.all([
          fetchAnalyticsSummary(),
          fetchAnalyticsByCategory(),
          fetchAnalyticsRsvpsByStatus(),
          fetchAnalyticsAttendanceStatus(),
          fetchAnalyticsPopularLocations(),
        ]);

        setSummary(summaryData);
        setByCategory(categoryData);
        setRsvpStatus(rsvpStatusData);
        setAttendanceStatus(attendanceStatusData);
        setPopularLocations(popularLocationsData);
      } catch (err) {
        console.error("Analytics load failed:", err);
        setError("Failed to load analytics data.");
      } finally {
        setLoading(false);
      }
    }

    loadAnalytics();
  }, []);

  if (loading) {
    return (
      <div style={styles.page}>
        <h1 style={styles.title}>Analytics</h1>
        <p>Loading analytics…</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={styles.page}>
        <h1 style={styles.title}>Analytics</h1>
        <p style={styles.error}>{error}</p>
      </div>
    );
  }

  return (
    <div style={styles.page}>
      <h1 style={styles.title}>Analytics</h1>

      {/* OVERVIEW */}
      <section style={styles.section}>
        <h2 style={styles.sectionTitle}>Overview</h2>
        {summary && (
          <div style={styles.cardGrid}>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Total events</div>
              <div style={styles.statValue}>{summary.total_events}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Active events</div>
              <div style={styles.statValue}>{summary.active_events}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Total RSVPs</div>
              <div style={styles.statValue}>{summary.total_rsvps}</div>
            </div>
            <div style={styles.statCard}>
              <div style={styles.statLabel}>Unique users</div>
              <div style={styles.statValue}>{summary.unique_users}</div>
            </div>
          </div>
        )}
      </section>

      {/* MAIN GRID */}
      <div style={styles.grid}>
        {/* LEFT COLUMN */}
        <div style={styles.column}>
          {/* EVENTS BY CATEGORY */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Events by Category</h2>
            <div style={styles.tableCard}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Category</th>
                    <th style={styles.th}>Events</th>
                  </tr>
                </thead>
                <tbody>
                  {byCategory.map((row) => (
                    <tr key={row.category}>
                      <td style={styles.td}>{row.category}</td>
                      <td style={styles.td}>{row.event_count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* POPULAR LOCATIONS */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Most Popular Locations</h2>
            <div style={styles.tableCard}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Location</th>
                    <th style={styles.th}>Events Hosted</th>
                  </tr>
                </thead>
                <tbody>
                  {popularLocations.map((row) => (
                    <tr key={row.building_name}>
                      <td style={styles.td}>{row.building_name}</td>
                      <td style={styles.td}>{row.events_hosted}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* RIGHT COLUMN */}
        <div style={styles.column}>
          {/* RSVP STATUS */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>RSVP Status</h2>
            <div style={styles.tableCard}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {rsvpStatus.map((row) => (
                    <tr key={row.rsvp_status}>
                      <td style={styles.td}>{row.rsvp_status}</td>
                      <td style={styles.td}>{row.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* ATTENDANCE STATUS */}
          <section style={styles.section}>
            <h2 style={styles.sectionTitle}>Attendance Status</h2>
            <div style={styles.tableCard}>
              <table style={styles.table}>
                <thead>
                  <tr>
                    <th style={styles.th}>Status</th>
                    <th style={styles.th}>Count</th>
                  </tr>
                </thead>
                <tbody>
                  {attendanceStatus.map((row) => (
                    <tr key={row.attendance_status}>
                      <td style={styles.td}>{row.attendance_status}</td>
                      <td style={styles.td}>{row.count}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
