// client/src/api.js

const API_BASE =
  process.env.REACT_APP_API_BASE || "http://127.0.0.1:5000";

async function request(path, options = {}) {
  const url = `${API_BASE}${path}`;

  const res = await fetch(url, {
    headers: {
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
    ...options,
  });

  // Try to parse json (even on errors)
  let data = null;
  const text = await res.text();
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = text || null;
  }

  if (!res.ok) {
    const msg =
      (data && (data.error || data.message)) ||
      (typeof data === "string" ? data : null) ||
      `Request failed (${res.status}) ${res.statusText}`;
    throw new Error(msg);
  }

  return data;
}

/** EVENTS */
export async function fetchEvents() {
  return request("/events", { method: "GET" });
}

export async function fetchEventById(id) {
  return request(`/events/${id}`, { method: "GET" });
}

export async function createEvent(payload) {
  // backend usually expects POST /events
  return request("/events", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function updateEvent(id, payload) {
  // backend usually expects PUT /events/:id
  return request(`/events/${id}`, {
    method: "PUT",
    body: JSON.stringify(payload),
  });
}

export async function deleteEvent(id) {
  return request(`/events/${id}`, { method: "DELETE" });
}

/** DEPARTMENTS + LOCATIONS */
export async function fetchDepartments() {
  return request("/departments", { method: "GET" });
}

export async function fetchLocations() {
  return request("/locations", { method: "GET" });
}

/** RSVPS */
export async function fetchRsvps() {
  return request("/rsvps", { method: "GET" });
}

/** ANALYTICS (your endpoints) */
export async function fetchAnalyticsSummary() {
  return request("/analytics/summary", { method: "GET" });
}

export async function fetchAnalyticsByCategory() {
  return request("/analytics/events-by-category", { method: "GET" });
}

export async function fetchAnalyticsRsvpsByStatus() {
  return request("/analytics/rsvps-by-status", { method: "GET" });
}

export async function fetchAnalyticsAttendanceStatus() {
  return request("/analytics/attendance-status", { method: "GET" });
}

export async function fetchAnalyticsPopularLocations() {
  return request("/analytics/popular-locations", { method: "GET" });
}

export async function fetchAnalyticsRsvpsOverTime() {
  return request("/analytics/rsvps-over-time", { method: "GET" });
}
