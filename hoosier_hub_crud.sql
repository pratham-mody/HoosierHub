-- =====================================================
-- HoosierHub: CRUD Operations Script
-- Complete Create, Read, Update, Delete Examples
-- Author: Shreyash Nadgouda
-- Date: November 2025
-- =====================================================

-- =====================================================
-- CREATE OPERATIONS
-- =====================================================

-- CREATE Operation 1: Add a new user
-- Author: Shreyash Nadgouda
INSERT INTO Users (name, email, major, academic_year)
VALUES ('Alex Thompson', 'athompso@iu.edu', 'Cybersecurity', 'Junior');

-- CREATE Operation 2: Add a new event
-- Author: Shubham Khupse
INSERT INTO Events (event_title, event_description, event_date, start_time, end_time, 
                    category, organizer_id, location_id, max_attendees, status)
VALUES ('Cybersecurity Summit 2025', 
        'Annual cybersecurity conference featuring industry experts and hands-on labs.',
        '2025-11-25', '09:00', '17:00', 'Seminar', 1, 1, 150, 'Active');

-- CREATE Operation 3: User RSVPs to an event
-- Author: Pratham Mody
INSERT INTO RSVPs (user_id, event_id, rsvp_status, attendance_status)
VALUES (1, 2, 'Confirmed', 'Pending');

-- CREATE Operation 4: Add a new location
-- Author: Shreyash Nadgouda
INSERT INTO Locations (building_name, room_number, address, capacity)
VALUES ('Chemistry Building', 'C001', '800 E Kirkwood Ave', 100);

-- =====================================================
-- READ OPERATIONS
-- =====================================================

-- READ Operation 1: Get all upcoming events
-- Author: Shreyash Nadgouda
-- Description: Retrieve all active events scheduled for the future
SELECT e.event_id, e.event_title, e.event_date, e.start_time, e.category,
       d.department_name as organizer, l.building_name, l.room_number
FROM Events e
JOIN Departments d ON e.organizer_id = d.department_id
JOIN Locations l ON e.location_id = l.location_id
WHERE e.event_date >= DATE('now') AND e.status = 'Active'
ORDER BY e.event_date, e.start_time;

-- READ Operation 2: Get user's RSVP'd events
-- Author: Shubham Khupse
-- Description: Find all events a specific user has registered for
SELECT u.name as user_name, e.event_title, e.event_date, e.start_time,
       r.rsvp_status, r.attendance_status
FROM RSVPs r
JOIN Users u ON r.user_id = u.user_id
JOIN Events e ON r.event_id = e.event_id
WHERE u.user_id = 1
ORDER BY e.event_date;

-- READ Operation 3: Get event attendance count
-- Author: Pratham Mody
-- Description: Count RSVPs for each event
SELECT e.event_title, e.event_date, e.max_attendees,
       COUNT(r.rsvp_id) as current_rsvps,
       (e.max_attendees - COUNT(r.rsvp_id)) as available_spots
FROM Events e
LEFT JOIN RSVPs r ON e.event_id = r.event_id AND r.rsvp_status = 'Confirmed'
WHERE e.status = 'Active'
GROUP BY e.event_id
ORDER BY e.event_date;

-- READ Operation 4: Find events by category
-- Author: Shreyash Nadgouda
-- Description: Get all career-related events
SELECT e.event_title, e.event_description, e.event_date, e.start_time,
       l.building_name, l.room_number
FROM Events e
JOIN Locations l ON e.location_id = l.location_id
WHERE e.category = 'Career' AND e.event_date >= DATE('now')
ORDER BY e.event_date;

-- READ Operation 5: Get most popular events
-- Author: Shubham Khupse
-- Description: Find events with highest RSVP counts
SELECT e.event_title, e.event_date, e.category,
       COUNT(r.rsvp_id) as total_rsvps
FROM Events e
LEFT JOIN RSVPs r ON e.event_id = r.event_id
WHERE r.rsvp_status = 'Confirmed'
GROUP BY e.event_id
ORDER BY total_rsvps DESC
LIMIT 5;

-- READ Operation 6: Search events by date range
-- Author: Pratham Mody
-- Description: Find events happening in a specific date range
SELECT e.event_title, e.event_date, e.start_time, e.category,
       d.department_name
FROM Events e
JOIN Departments d ON e.organizer_id = d.department_id
WHERE e.event_date BETWEEN '2025-11-15' AND '2025-11-20'
  AND e.status = 'Active'
ORDER BY e.event_date, e.start_time;

-- READ Operation 7: Get department's organized events
-- Author: Shreyash Nadgouda
-- Description: List all events organized by a specific department
SELECT d.department_name, e.event_title, e.event_date, e.category,
       COUNT(r.rsvp_id) as total_attendees
FROM Departments d
JOIN Events e ON d.department_id = e.organizer_id
LEFT JOIN RSVPs r ON e.event_id = r.event_id
WHERE d.department_id = 1
GROUP BY e.event_id
ORDER BY e.event_date;

-- READ Operation 8: Find available events with spots
-- Author: Shubham Khupse
-- Description: Show events that still have available capacity
SELECT e.event_title, e.event_date, e.max_attendees,
       COUNT(r.rsvp_id) as current_rsvps
FROM Events e
LEFT JOIN RSVPs r ON e.event_id = r.event_id AND r.rsvp_status = 'Confirmed'
WHERE e.max_attendees IS NOT NULL
GROUP BY e.event_id
HAVING COUNT(r.rsvp_id) < e.max_attendees
ORDER BY e.event_date;

-- =====================================================
-- UPDATE OPERATIONS
-- =====================================================

-- UPDATE Operation 1: Update event details
-- Author: Shreyash Nadgouda
-- Description: Change event time and location
UPDATE Events
SET start_time = '15:00',
    end_time = '18:00',
    location_id = 2,
    updated_at = CURRENT_TIMESTAMP
WHERE event_id = 5;

-- UPDATE Operation 2: Update RSVP status
-- Author: Shubham Khupse
-- Description: Cancel an RSVP
UPDATE RSVPs
SET rsvp_status = 'Cancelled'
WHERE rsvp_id = 10;

-- UPDATE Operation 3: Mark attendance
-- Author: Pratham Mody
-- Description: Update attendance status after event
UPDATE RSVPs
SET attendance_status = 'Attended'
WHERE event_id = 12 AND user_id IN (1, 4, 5, 7);

-- UPDATE Operation 4: Update user information
-- Author: Shreyash Nadgouda
-- Description: Update student's academic year
UPDATE Users
SET academic_year = 'Senior'
WHERE user_id = 6 AND academic_year = 'Junior';

-- UPDATE Operation 5: Change event status
-- Author: Shubham Khupse
-- Description: Mark past event as completed
UPDATE Events
SET status = 'Completed',
    updated_at = CURRENT_TIMESTAMP
WHERE event_date < DATE('now') AND status = 'Active';

-- UPDATE Operation 6: Update location capacity
-- Author: Pratham Mody
-- Description: Modify room capacity
UPDATE Locations
SET capacity = 200
WHERE location_id = 1;

-- =====================================================
-- DELETE OPERATIONS
-- =====================================================

-- DELETE Operation 1: Remove cancelled RSVP
-- Author: Shreyash Nadgouda
-- Description: Delete RSVP records with cancelled status
DELETE FROM RSVPs
WHERE rsvp_status = 'Cancelled';

-- DELETE Operation 2: Delete past completed events (soft delete alternative)
-- Author: Shubham Khupse
-- Description: Remove old completed events from 6+ months ago
-- Note: In production, use soft delete or archival instead
DELETE FROM Events
WHERE status = 'Completed' 
  AND event_date < DATE('now', '-6 months');

-- DELETE Operation 3: Remove duplicate RSVPs
-- Author: Pratham Mody
-- Description: Delete duplicate RSVP entries (keeping the earliest)
DELETE FROM RSVPs
WHERE rsvp_id NOT IN (
    SELECT MIN(rsvp_id)
    FROM RSVPs
    GROUP BY user_id, event_id
);

-- DELETE Operation 4: Delete inactive users
-- Author: Shreyash Nadgouda
-- Description: Remove users who never RSVP'd to any event
-- Note: Use cautiously - consider soft delete in production
DELETE FROM Users
WHERE user_id NOT IN (
    SELECT DISTINCT user_id FROM RSVPs
)
AND created_at < DATE('now', '-1 year');

-- =====================================================
-- ANALYTICAL QUERIES (for Visualization)
-- =====================================================

-- ANALYTICS Query 1: Events by category distribution
-- Author: Shreyash Nadgouda
-- Purpose: Data for pie/bar chart visualization
SELECT category, COUNT(*) as event_count
FROM Events
WHERE status = 'Active'
GROUP BY category
ORDER BY event_count DESC;

-- ANALYTICS Query 2: RSVPs over time
-- Author: Shubham Khupse
-- Purpose: Data for time-series line chart
SELECT DATE(rsvp_date) as date, COUNT(*) as daily_rsvps
FROM RSVPs
WHERE rsvp_status = 'Confirmed'
GROUP BY DATE(rsvp_date)
ORDER BY date;

-- ANALYTICS Query 3: Popular locations
-- Author: Pratham Mody
-- Purpose: Data for bar chart showing venue usage
SELECT l.building_name, COUNT(e.event_id) as events_hosted
FROM Locations l
LEFT JOIN Events e ON l.location_id = e.location_id
GROUP BY l.location_id
ORDER BY events_hosted DESC
LIMIT 10;

-- ANALYTICS Query 4: User engagement metrics
-- Author: Shreyash Nadgouda
-- Purpose: Dashboard metrics
SELECT 
    u.academic_year,
    COUNT(DISTINCT u.user_id) as total_users,
    COUNT(r.rsvp_id) as total_rsvps,
    ROUND(CAST(COUNT(r.rsvp_id) AS FLOAT) / COUNT(DISTINCT u.user_id), 2) as avg_rsvps_per_user
FROM Users u
LEFT JOIN RSVPs r ON u.user_id = r.user_id
GROUP BY u.academic_year
ORDER BY total_rsvps DESC;

-- ANALYTICS Query 5: Department engagement
-- Author: Shubham Khupse
-- Purpose: Compare department event activity
SELECT 
    d.department_name,
    COUNT(e.event_id) as events_organized,
    COUNT(r.rsvp_id) as total_attendees
FROM Departments d
LEFT JOIN Events e ON d.department_id = e.organizer_id
LEFT JOIN RSVPs r ON e.event_id = r.event_id
GROUP BY d.department_id
ORDER BY total_attendees DESC;

-- =====================================================
-- End of CRUD Operations Script
-- =====================================================
