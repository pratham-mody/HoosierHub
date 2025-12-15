// client/src/EventFormModal.jsx
import React, { useEffect, useMemo, useState } from "react";
import "./App.css";
import { createEvent, updateEvent, fetchDepartments, fetchLocations } from "./api";

/**
 * Props:
 * - isOpen: boolean
 * - mode: "create" | "edit"
 * - initialData: event object (required for edit)
 * - onClose: () => void
 * - onSuccess: () => void  (refresh list after create/edit)
 */
export default function EventFormModal({
  isOpen,
  mode = "create",
  initialData = null,
  onClose,
  onSuccess,
}) {
  const isEdit = mode === "edit";

  const EMPTY = useMemo(
    () => ({
      title: "",
      description: "",
      date: "", // UI uses yyyy-mm-dd
      start_time: "",
      end_time: "",
      category: "",
      status: "Active",
      max_attendees: "",
      organizer_id: "",
      location_id: "",
    }),
    []
  );

  const [form, setForm] = useState(EMPTY);
  const [departments, setDepartments] = useState([]);
  const [locations, setLocations] = useState([]);
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    // Set initial form (support both backend keys + frontend keys)
    if (isEdit && initialData) {
      setForm({
        title: initialData.title ?? "",
        description: initialData.description ?? "",
        // backend might return event_date, UI expects date
        date: initialData.event_date ?? initialData.date ?? "",
        start_time: initialData.start_time ?? "",
        end_time: initialData.end_time ?? "",
        category: initialData.category ?? "",
        status: initialData.status ?? "Active",
        max_attendees:
          initialData.max_attendees === null || initialData.max_attendees === undefined
            ? ""
            : String(initialData.max_attendees),
        organizer_id:
          initialData.organizer_id ?? initialData.department_id ?? initialData.organizer ?? "",
        location_id: initialData.location_id ?? initialData.location ?? "",
      });
    } else {
      setForm(EMPTY);
    }

    setError("");

    (async () => {
      try {
        const deps = await fetchDepartments();
        const locs = await fetchLocations();
        setDepartments(Array.isArray(deps) ? deps : []);
        setLocations(Array.isArray(locs) ? locs : []);
      } catch (e) {
        console.error(e);
        setDepartments([]);
        setLocations([]);
        setError("Failed to load departments/locations.");
      }
    })();
  }, [isOpen, isEdit, initialData, EMPTY]);

  if (!isOpen) return null;

  const updateField = (key) => (e) => {
    setForm((prev) => ({ ...prev, [key]: e.target.value }));
  };

  const deptOptions = departments
    .map((d) => {
      const id = d.organizer_id ?? d.department_id ?? d.id;
      const name = d.department_name ?? d.name ?? d.organizer_name ?? d.title;
      if (id === undefined || id === null) return null;
      return { id: String(id), name: String(name ?? `Department ${id}`) };
    })
    .filter(Boolean);

  const locationOptions = locations
    .map((l) => {
      const id = l.location_id ?? l.id;
      const name = l.building_name ?? l.location_name ?? l.name ?? l.title;
      if (id === undefined || id === null) return null;
      return { id: String(id), name: String(name ?? `Location ${id}`) };
    })
    .filter(Boolean);

  const validate = () => {
    const missing = [];
    if (!form.title.trim()) missing.push("title");
    if (!form.description.trim()) missing.push("description");
    if (!form.date) missing.push("event_date"); // match backend name
    if (!form.start_time) missing.push("start_time");
    if (!form.category) missing.push("category");
    if (!form.status) missing.push("status");
    if (!form.organizer_id) missing.push("organizer_id");
    if (!form.location_id) missing.push("location_id");

    if (missing.length) {
      setError(`Missing fields: ${missing.join(", ")}`);
      return false;
    }
    return true;
  };

  const buildPayload = () => {
    const payload = {
      title: form.title.trim(),
      description: form.description.trim(),

      // ✅ backend expects event_date
      event_date: form.date,

      // ✅ keep date too (harmless, helps if any endpoint still uses it)
      date: form.date,

      start_time: form.start_time,
      end_time: form.end_time || null,
      category: form.category,
      status: form.status,
      max_attendees: form.max_attendees === "" ? null : Number(form.max_attendees),
      organizer_id: Number(form.organizer_id),
      location_id: Number(form.location_id),
    };

    return payload;
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    setError("");

    if (!validate()) return;

    setSaving(true);
    try {
      const payload = buildPayload();

      if (isEdit) {
        const id = initialData?.event_id ?? initialData?.id;
        if (!id) throw new Error("Missing event id for edit.");
        await updateEvent(id, payload);
      } else {
        await createEvent(payload);
      }

      await onSuccess?.();
      onClose?.();
    } catch (err) {
      console.error(err);
      setError(err?.message || "Failed to save event.");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="hh-modalOverlay" onClick={onClose}>
      <div className="hh-modal" onClick={(e) => e.stopPropagation()}>
        <button className="hh-close" onClick={onClose} aria-label="Close" type="button">
          ×
        </button>

        <h2 className="hh-title">{isEdit ? "Edit Event" : "Create New Event"}</h2>

        {error ? <div className="hh-error">{error}</div> : null}

        <form onSubmit={onSubmit} className="hh-form">
          <div className="hh-grid2">
            <div className="hh-field">
              <label>Title</label>
              <input value={form.title} onChange={updateField("title")} />
            </div>

            <div className="hh-field">
              <label>Description</label>
              <textarea value={form.description} onChange={updateField("description")} />
            </div>
          </div>

          <div className="hh-grid2">
            <div className="hh-field">
              <label>Date</label>
              <input type="date" value={form.date} onChange={updateField("date")} />
            </div>

            <div className="hh-field">
              <label>Start time</label>
              <input type="time" value={form.start_time} onChange={updateField("start_time")} />
            </div>
          </div>

          <div className="hh-grid2">
            <div className="hh-field">
              <label>End time (optional)</label>
              <input type="time" value={form.end_time} onChange={updateField("end_time")} />
            </div>

            <div className="hh-field">
              <label>Status</label>
              <select value={form.status} onChange={updateField("status")}>
                <option value="Active">Active</option>
                <option value="Cancelled">Cancelled</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          <div className="hh-grid2">
            <div className="hh-field">
              <label>Category</label>
              <select value={form.category} onChange={updateField("category")}>
                <option value="">Select category</option>
                <option value="Academic">Academic</option>
                <option value="Career">Career</option>
                <option value="Cultural">Cultural</option>
                <option value="Seminar">Seminar</option>
                <option value="Social">Social</option>
                <option value="Sports">Sports</option>
                <option value="Workshop">Workshop</option>
              </select>
            </div>

            <div className="hh-field">
              <label>Max attendees (optional)</label>
              <input
                type="number"
                min="0"
                value={form.max_attendees}
                onChange={updateField("max_attendees")}
              />
            </div>
          </div>

          <div className="hh-field">
            <label>Organizer (Department)</label>
            <select value={form.organizer_id} onChange={updateField("organizer_id")}>
              <option value="">Select department</option>
              {deptOptions.map((d) => (
                <option key={d.id} value={d.id}>
                  {d.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hh-field">
            <label>Location</label>
            <select value={form.location_id} onChange={updateField("location_id")}>
              <option value="">Select location</option>
              {locationOptions.map((l) => (
                <option key={l.id} value={l.id}>
                  {l.name}
                </option>
              ))}
            </select>
          </div>

          <div className="hh-actions">
            <button
              type="button"
              className="hh-btn hh-btnGhost"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </button>

            <button type="submit" className="hh-btn hh-btnPrimary" disabled={saving}>
              {saving ? "Saving..." : isEdit ? "Save changes" : "Create event"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
