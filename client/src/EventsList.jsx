// client/src/EventsList.jsx
import React, { useEffect, useMemo, useState } from "react";
import {
  fetchEvents,
  fetchEventById,
  deleteEvent as apiDeleteEvent,
} from "./api";
import EventFormModal from "./EventFormModal";

export default function EventsList() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  // search
  const [q, setQ] = useState("");

  // modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState("create"); // "create" | "edit"
  const [editingEvent, setEditingEvent] = useState(null);

  const load = async () => {
    setLoading(true);
    setErr("");
    try {
      const data = await fetchEvents();
      setEvents(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error(e);
      setErr(e?.message || "Failed to load events.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  const normalized = (s) => String(s ?? "").toLowerCase();

  const filtered = useMemo(() => {
    const term = normalized(q).trim();
    if (!term) return events;

    return events.filter((ev) => {
      return (
        normalized(ev.title).includes(term) ||
        normalized(ev.category).includes(term) ||
        normalized(ev.department_name || ev.organizer_name || ev.department).includes(term) ||
        normalized(ev.location_name || ev.building_name || ev.location).includes(term)
      );
    });
  }, [events, q]);

  const openCreate = () => {
    setModalMode("create");
    setEditingEvent(null);
    setIsModalOpen(true);
  };

  const openEdit = async (ev) => {
    try {
      // Always fetch the full event so organizer_id/location_id exist for edit payload
      const id = ev?.event_id ?? ev?.id;
      if (!id) throw new Error("Missing event id");

      const full = await fetchEventById(id);
      setModalMode("edit");
      setEditingEvent(full);
      setIsModalOpen(true);
    } catch (e) {
      console.error(e);
      alert(e?.message || "Failed to open edit.");
    }
  };

  const onClose = () => setIsModalOpen(false);

  const onSuccess = async () => {
    // reload list after create/edit
    await load();
  };

  const onDelete = async (ev) => {
    const id = ev?.event_id ?? ev?.id;
    if (!id) return;

    const ok = window.confirm(`Delete "${ev.title}"?`);
    if (!ok) return;

    try {
      await apiDeleteEvent(id);
      await load();
    } catch (e) {
      console.error(e);
      alert(e?.message || "Failed to delete event.");
    }
  };

  return (
    <div style={{ padding: 28 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <h1 style={{ margin: 0, fontSize: 44, fontWeight: 800 }}>Active Events</h1>

        <div style={{ marginLeft: "auto", display: "flex", gap: 12, alignItems: "center" }}>
          <input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search by title, category, department, or location"
            style={{
              width: 360,
              height: 38,
              borderRadius: 10,
              border: "1px solid rgba(0,0,0,.25)",
              padding: "0 12px",
              background: "rgba(255,255,255,.75)",
              outline: "none",
            }}
          />

          <button
            type="button"
            onClick={openCreate}
            style={{
              height: 38,
              padding: "0 16px",
              borderRadius: 999,
              border: "none",
              cursor: "pointer",
              background: "#8c0000",
              color: "white",
              fontWeight: 700,
            }}
          >
            + Create Event
          </button>
        </div>
      </div>

      {loading ? <p style={{ marginTop: 16 }}>Loading…</p> : null}
      {err ? (
        <p style={{ marginTop: 16, color: "#8c0000", fontWeight: 600 }}>{err}</p>
      ) : null}

      <div
        style={{
          marginTop: 18,
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(420px, 1fr))",
          gap: 22,
        }}
      >
        {filtered.map((ev) => {
          const id = ev?.event_id ?? ev?.id;

          return (
            <div
              key={id}
              style={{
                background: "rgba(0,0,0,.86)",
                borderRadius: 28,
                padding: 26,
                color: "white",
                boxShadow: "0 14px 40px rgba(0,0,0,.22)",
                minHeight: 250,
              }}
            >
              <h2 style={{ marginTop: 0, marginBottom: 10, fontSize: 28, fontWeight: 800 }}>
                {ev.title}
              </h2>
              <p style={{ marginTop: 0, marginBottom: 18, color: "rgba(255,255,255,.85)" }}>
                {ev.description}
              </p>

              <div style={{ display: "grid", gap: 10, fontSize: 15 }}>
                <div>
                  <b>Date:</b> {ev.date}
                </div>
                <div>
                  <b>Time:</b> {ev.start_time} {ev.end_time ? `– ${ev.end_time}` : ""}
                </div>
                <div>
                  <b>Category:</b> {ev.category}
                </div>
                <div>
                  <b>Department:</b>{" "}
                  {ev.department_name || ev.organizer_name || ev.department || "—"}
                </div>
                <div>
                  <b>Location:</b>{" "}
                  {ev.location_name || ev.building_name || ev.location || "—"}
                </div>
              </div>

              <div style={{ marginTop: 18, display: "flex", gap: 10 }}>
                <button
                  type="button"
                  onClick={() => openEdit(ev)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: "1px solid rgba(255,255,255,.35)",
                    background: "rgba(255,255,255,.9)",
                    cursor: "pointer",
                    fontWeight: 700,
                  }}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onDelete(ev)}
                  style={{
                    padding: "8px 14px",
                    borderRadius: 999,
                    border: "none",
                    background: "#8c0000",
                    color: "white",
                    cursor: "pointer",
                    fontWeight: 800,
                  }}
                >
                  Delete
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <EventFormModal
        isOpen={isModalOpen}
        mode={modalMode}
        initialData={editingEvent}
        onClose={onClose}
        onSuccess={onSuccess}
      />
    </div>
  );
}
