from flask import Flask, jsonify, request, g
from flask_cors import CORS
import sqlite3
from sqlite3 import IntegrityError

# Path to your SQLite DB file
DATABASE = "hoosier_hub.db"

app = Flask(__name__)
CORS(app, origins=["http://localhost:3000", "http://127.0.0.1:3000"], supports_credentials=True)


# -------------------------------------------------------------------
# DB helpers
# -------------------------------------------------------------------
def get_db():
    if "db" not in g:
        conn = sqlite3.connect(DATABASE)
        conn.row_factory = sqlite3.Row
        g.db = conn
    return g.db


@app.teardown_appcontext
def close_db(exception):
    db = g.pop("db", None)
    if db is not None:
        db.close()


def row_to_dict(row):
    return {k: row[k] for k in row.keys()}


# -------------------------------------------------------------------
# Utility: fetch a single event in the shape the frontend expects
# -------------------------------------------------------------------
def fetch_event_by_id(event_id: int):
    db = get_db()
    cur = db.execute(
        """
        SELECT
            e.event_id,
            e.event_title AS title,
            e.event_description AS description,
            e.event_date,
            e.start_time,
            e.end_time,
            e.category,
            e.status,
            e.max_attendees,
            e.created_at,
            e.updated_at,
            d.department_id,
            d.department_name,
            d.contact_email AS department_email,
            l.location_id,
            l.building_name,
            l.room_number,
            l.address,
            l.capacity
        FROM Events e
        JOIN Departments d ON e.organizer_id = d.department_id
        JOIN Locations l   ON e.location_id = l.location_id
        WHERE e.event_id = ?
        """,
        (event_id,),
    )
    row = cur.fetchone()
    return row_to_dict(row) if row else None


# -------------------------------------------------------------------
# Basic health check
# -------------------------------------------------------------------
@app.route("/")
def index():
    return jsonify({"message": "HoosierHub API is running"})


# -------------------------------------------------------------------
# READ: list events & single event
# -------------------------------------------------------------------
@app.route("/events", methods=["GET"])
def list_events():
    """
    Returns all events (not just Active) so admin CRUD still sees them.
    Frontend can filter by status if needed.
    """
    db = get_db()
    cur = db.execute(
        """
        SELECT
            e.event_id,
            e.event_title AS title,
            e.event_description AS description,
            e.event_date,
            e.start_time,
            e.end_time,
            e.category,
            e.status,
            e.max_attendees,
            d.department_name,
            l.building_name,
            l.room_number
        FROM Events e
        JOIN Departments d ON e.organizer_id = d.department_id
        JOIN Locations l   ON e.location_id = l.location_id
        ORDER BY e.event_date, e.start_time
        """
    )
    events = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(events)


@app.route("/events/<int:event_id>", methods=["GET"])
def get_event(event_id):
    event = fetch_event_by_id(event_id)
    if not event:
        return jsonify({"error": "Event not found"}), 404
    return jsonify(event)


# -------------------------------------------------------------------
# CREATE: add new event
# -------------------------------------------------------------------
@app.route("/events", methods=["POST"])
def create_event():
    data = request.get_json() or {}

    required_fields = [
        "title",
        "event_date",
        "start_time",
        "category",
        "organizer_id",
        "location_id",
    ]

    missing = [f for f in required_fields if f not in data]
    if missing:
        return jsonify({"error": f"Missing fields: {', '.join(missing)}"}), 400

    title = data["title"]
    description = data.get("description")
    event_date = data["event_date"]      # 'YYYY-MM-DD'
    start_time = data["start_time"]      # 'HH:MM'
    end_time = data.get("end_time")      # 'HH:MM' or None
    category = data["category"]
    organizer_id = data["organizer_id"]  # department_id
    location_id = data["location_id"]
    max_attendees = data.get("max_attendees")
    status = data.get("status", "Active")

    db = get_db()
    try:
        cur = db.execute(
            """
            INSERT INTO Events (
                event_title,
                event_description,
                event_date,
                start_time,
                end_time,
                category,
                organizer_id,
                location_id,
                max_attendees,
                status
            )
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
            """,
            (
                title,
                description,
                event_date,
                start_time,
                end_time,
                category,
                organizer_id,
                location_id,
                max_attendees,
                status,
            ),
        )
        db.commit()
    except IntegrityError as e:
        return jsonify({"error": str(e)}), 400

    new_id = cur.lastrowid
    event = fetch_event_by_id(new_id)
    return jsonify(event), 201


# -------------------------------------------------------------------
# UPDATE: edit event (partial update allowed)
# -------------------------------------------------------------------
@app.route("/events/<int:event_id>", methods=["PUT"])
def update_event(event_id):
    if not fetch_event_by_id(event_id):
        return jsonify({"error": "Event not found"}), 404

    data = request.get_json() or {}

    # Map JSON keys -> DB columns
    field_map = {
        "title": "event_title",
        "description": "event_description",
        "event_date": "event_date",
        "start_time": "start_time",
        "end_time": "end_time",
        "category": "category",
        "status": "status",
        "max_attendees": "max_attendees",
        "organizer_id": "organizer_id",
        "location_id": "location_id",
    }

    set_clauses = []
    values = []

    for json_key, col in field_map.items():
        if json_key in data:
            set_clauses.append(f"{col} = ?")
            values.append(data[json_key])

    if not set_clauses:
        return jsonify({"error": "No valid fields to update"}), 400

    # Always update timestamp
    set_clauses.append("updated_at = CURRENT_TIMESTAMP")

    values.append(event_id)

    db = get_db()
    try:
        db.execute(
            f"""
            UPDATE Events
            SET {", ".join(set_clauses)}
            WHERE event_id = ?
            """,
            values,
        )
        db.commit()
    except IntegrityError as e:
        return jsonify({"error": str(e)}), 400

    event = fetch_event_by_id(event_id)
    return jsonify(event)


# -------------------------------------------------------------------
# DELETE: remove event
# -------------------------------------------------------------------
@app.route("/events/<int:event_id>", methods=["DELETE"])
def delete_event(event_id):
    db = get_db()
    cur = db.execute("DELETE FROM Events WHERE event_id = ?", (event_id,))
    db.commit()

    if cur.rowcount == 0:
        return jsonify({"error": "Event not found"}), 404

    # RSVPs are ON DELETE CASCADE in the schema, so they’ll be cleaned up.
    return jsonify({"message": "Event deleted"}), 200


# -------------------------------------------------------------------
# READ: departments
# -------------------------------------------------------------------
@app.route("/departments", methods=["GET"])
def list_departments():
    db = get_db()
    cur = db.execute(
        """
        SELECT
            department_id,
            department_name,
            contact_email AS contact_email,
            phone,
            website
        FROM Departments
        ORDER BY department_name
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


# -------------------------------------------------------------------
# READ: locations
# -------------------------------------------------------------------
@app.route("/locations", methods=["GET"])
def list_locations():
    db = get_db()
    cur = db.execute(
        """
        SELECT
            location_id,
            building_name,
            room_number,
            address,
            capacity
        FROM Locations
        ORDER BY building_name, room_number
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


# -------------------------------------------------------------------
# READ: RSVPs (with event + user info)
# -------------------------------------------------------------------
@app.route("/rsvps", methods=["GET"])
def list_rsvps():
    db = get_db()
    cur = db.execute(
        """
        SELECT
            r.rsvp_id,
            e.event_title,
            u.name       AS user_name,
            u.email      AS user_email,
            r.rsvp_status,
            r.attendance_status,
            r.rsvp_date
        FROM RSVPs r
        JOIN Events e ON r.event_id = e.event_id
        JOIN Users  u ON r.user_id  = u.user_id
        ORDER BY r.rsvp_date DESC
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


# -------------------------------------------------------------------
# ANALYTICS ENDPOINTS
# -------------------------------------------------------------------

@app.route("/analytics/summary", methods=["GET"])
def analytics_summary():
    """
    High-level counts for dashboard cards.
    """
    db = get_db()

    total_events = db.execute("SELECT COUNT(*) FROM Events").fetchone()[0]
    active_events = db.execute(
        "SELECT COUNT(*) FROM Events WHERE status = 'Active'"
    ).fetchone()[0]
    total_rsvps = db.execute("SELECT COUNT(*) FROM RSVPs").fetchone()[0]
    unique_users = db.execute(
        "SELECT COUNT(DISTINCT user_id) FROM RSVPs"
    ).fetchone()[0]

    return jsonify(
        {
            "total_events": total_events,
            "active_events": active_events,
            "total_rsvps": total_rsvps,
            "unique_users": unique_users,
        }
    )


@app.route("/analytics/events-by-category", methods=["GET"])
def analytics_events_by_category():
    db = get_db()
    cur = db.execute(
        """
        SELECT category, COUNT(*) AS event_count
        FROM Events
        GROUP BY category
        ORDER BY event_count DESC
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


@app.route("/analytics/rsvps-by-status", methods=["GET"])
def analytics_rsvps_by_status():
    db = get_db()
    cur = db.execute(
        """
        SELECT rsvp_status, COUNT(*) AS count
        FROM RSVPs
        GROUP BY rsvp_status
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


@app.route("/analytics/attendance-status", methods=["GET"])
def analytics_attendance_status():
    db = get_db()
    cur = db.execute(
        """
        SELECT attendance_status, COUNT(*) AS count
        FROM RSVPs
        GROUP BY attendance_status
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


@app.route("/analytics/popular-locations", methods=["GET"])
def analytics_popular_locations():
    db = get_db()
    cur = db.execute(
        """
        SELECT
            l.building_name,
            COUNT(e.event_id) AS events_hosted
        FROM Locations l
        LEFT JOIN Events e ON l.location_id = e.location_id
        GROUP BY l.location_id
        ORDER BY events_hosted DESC
        LIMIT 10
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


@app.route("/analytics/rsvps-over-time", methods=["GET"])
def analytics_rsvps_over_time():
    db = get_db()
    cur = db.execute(
        """
        SELECT
            DATE(rsvp_date) AS date,
            COUNT(*)        AS daily_rsvps
        FROM RSVPs
        WHERE rsvp_status = 'Confirmed'
        GROUP BY DATE(rsvp_date)
        ORDER BY date
        """
    )
    rows = [row_to_dict(r) for r in cur.fetchall()]
    return jsonify(rows)


# -------------------------------------------------------------------
# Main entry
# -------------------------------------------------------------------
if __name__ == "__main__":
    app.run(debug=True)
