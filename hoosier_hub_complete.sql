-- =====================================================
-- HoosierHub: Complete Database Setup Script
-- This script creates the database, tables, inserts sample data,
-- and demonstrates all CRUD operations
-- Author: Shreyash Nadgouda, Shubham Khupse, Pratham Mody
-- Date: November 2025
-- =====================================================

-- =====================================================
-- PART 1: DATABASE CREATION (DDL)
-- =====================================================

-- Drop tables if they exist (for clean recreation)
DROP TABLE IF EXISTS RSVPs;
DROP TABLE IF EXISTS Events;
DROP TABLE IF EXISTS Locations;
DROP TABLE IF EXISTS Departments;
DROP TABLE IF EXISTS Users;

-- Create Users table
-- Author: Shreyash Nadgouda
CREATE TABLE Users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    major VARCHAR(100),
    academic_year VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    CONSTRAINT chk_email_format CHECK (email LIKE '%@%'),
    CONSTRAINT chk_academic_year CHECK (academic_year IN ('Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'))
);

-- Create Departments table
-- Author: Shubham Khupse
CREATE TABLE Departments (
    department_id INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name VARCHAR(150) NOT NULL UNIQUE,
    contact_email VARCHAR(100),
    phone VARCHAR(20),
    website VARCHAR(255),
    CONSTRAINT chk_dept_email CHECK (contact_email IS NULL OR contact_email LIKE '%@%')
);

-- Create Locations table
-- Author: Pratham Mody
CREATE TABLE Locations (
    location_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_name VARCHAR(100) NOT NULL,
    room_number VARCHAR(20),
    address VARCHAR(255),
    capacity INTEGER,
    CONSTRAINT chk_capacity CHECK (capacity IS NULL OR capacity > 0),
    CONSTRAINT unq_building_room UNIQUE (building_name, room_number)
);

-- Create Events table
-- Author: Shreyash Nadgouda
CREATE TABLE Events (
    event_id INTEGER PRIMARY KEY AUTOINCREMENT,
    event_title VARCHAR(200) NOT NULL,
    event_description TEXT,
    event_date DATE NOT NULL,
    start_time TIME NOT NULL,
    end_time TIME,
    category VARCHAR(50) NOT NULL,
    organizer_id INTEGER NOT NULL,
    location_id INTEGER NOT NULL,
    max_attendees INTEGER,
    status VARCHAR(20) DEFAULT 'Active',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (organizer_id) REFERENCES Departments(department_id) ON DELETE RESTRICT,
    FOREIGN KEY (location_id) REFERENCES Locations(location_id) ON DELETE RESTRICT,
    CONSTRAINT chk_event_date CHECK (event_date >= DATE('2025-01-01')),
    CONSTRAINT chk_times CHECK (end_time IS NULL OR end_time >= start_time),
    CONSTRAINT chk_max_attendees CHECK (max_attendees IS NULL OR max_attendees > 0),
    CONSTRAINT chk_status CHECK (status IN ('Active', 'Cancelled', 'Completed')),
    CONSTRAINT chk_category CHECK (category IN ('Academic', 'Social', 'Career', 'Sports', 'Cultural', 'Workshop', 'Seminar', 'Other'))
);

-- Create RSVPs table
-- Author: Shubham Khupse
CREATE TABLE RSVPs (
    rsvp_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,
    rsvp_status VARCHAR(20) DEFAULT 'Confirmed',
    rsvp_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    attendance_status VARCHAR(20) DEFAULT 'Pending',
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE,
    CONSTRAINT unq_user_event UNIQUE (user_id, event_id),
    CONSTRAINT chk_rsvp_status CHECK (rsvp_status IN ('Confirmed', 'Cancelled', 'Waitlist')),
    CONSTRAINT chk_attendance CHECK (attendance_status IN ('Pending', 'Attended', 'No-Show'))
);

-- Create Indexes
-- Author: Pratham Mody
CREATE INDEX idx_users_email ON Users(email);
CREATE INDEX idx_events_date ON Events(event_date);
CREATE INDEX idx_events_category ON Events(category);
CREATE INDEX idx_events_organizer ON Events(organizer_id);
CREATE INDEX idx_events_location ON Events(location_id);
CREATE INDEX idx_locations_building ON Locations(building_name);
CREATE INDEX idx_rsvps_user ON RSVPs(user_id);
CREATE INDEX idx_rsvps_event ON RSVPs(event_id);
CREATE INDEX idx_rsvps_status ON RSVPs(rsvp_status);

-- =====================================================
-- PART 2: DATA INSERTION (DML)
-- =====================================================

-- Insert Departments
-- Author: Shreyash Nadgouda
INSERT INTO Departments (department_name, contact_email, phone, website) VALUES
('Luddy School of Informatics, Computing, and Engineering', 'luddy@indiana.edu', '812-856-5754', 'https://luddy.indiana.edu'),
('Kelley School of Business', 'kelley@indiana.edu', '812-855-8100', 'https://kelley.iu.edu'),
('College of Arts and Sciences', 'cas@indiana.edu', '812-855-1821', 'https://college.indiana.edu'),
('School of Public Health', 'sph@indiana.edu', '812-855-2528', 'https://publichealth.indiana.edu'),
('Media School', 'mediaschool@indiana.edu', '812-855-9247', 'https://mediaschool.indiana.edu'),
('School of Education', 'education@indiana.edu', '812-856-8500', 'https://education.indiana.edu'),
('Hamilton Lugar School', 'hls@indiana.edu', '812-855-4191', 'https://hamiltonlugar.indiana.edu'),
('Student Activities Office', 'activities@indiana.edu', '812-855-7793', 'https://studentaffairs.indiana.edu');

-- Insert Locations
-- Author: Shubham Khupse
INSERT INTO Locations (building_name, room_number, address, capacity) VALUES
('Luddy Hall', '3069', '700 N Woodlawn Ave', 150),
('Luddy Hall', '1106', '700 N Woodlawn Ave', 80),
('Kelley School', 'BU100', '1309 E 10th St', 200),
('Indiana Memorial Union', 'Georgian Room', '900 E 7th St', 300),
('Indiana Memorial Union', 'State Room East', '900 E 7th St', 120),
('Ballantine Hall', '006', '1020 E Kirkwood Ave', 60),
('Ballantine Hall', '103', '1020 E Kirkwood Ave', 100),
('Simon Hall', 'Auditorium', '1201 E 7th St', 250),
('Wells Library', 'Room E170', '1320 E 10th St', 40),
('Assembly Hall', 'Main Floor', '1001 E 17th St', 5000),
('Memorial Stadium', 'Field', '1601 N Fee Ln', 10000),
('Eskenazi Museum', 'Atrium', '1133 E 7th St', 75);

-- Insert Users
-- Author: Pratham Mody
INSERT INTO Users (name, email, major, academic_year) VALUES
('Shreyash Nadgouda', 'snadgoud@iu.edu', 'Data Science', 'Graduate'),
('Shubham Khupse', 'skhupse@iu.edu', 'Data Science', 'Graduate'),
('Pratham Mody', 'pmody@iu.edu', 'Computer Science', 'Graduate'),
('Emily Johnson', 'ejohnso@iu.edu', 'Business Analytics', 'Junior'),
('Michael Chen', 'mchen@iu.edu', 'Information Systems', 'Senior'),
('Sarah Williams', 'swillia@iu.edu', 'Computer Science', 'Sophomore'),
('David Martinez', 'dmartine@iu.edu', 'Data Science', 'Junior'),
('Jessica Brown', 'jbrown@iu.edu', 'Informatics', 'Senior'),
('Ryan Taylor', 'rtaylor@iu.edu', 'Finance', 'Freshman'),
('Amanda Garcia', 'agarcia@iu.edu', 'Media', 'Sophomore'),
('Christopher Lee', 'clee@iu.edu', 'Public Health', 'Graduate'),
('Lauren Davis', 'ldavis@iu.edu', 'International Studies', 'Junior'),
('Daniel Wilson', 'dwilson@iu.edu', 'Education', 'Senior'),
('Rachel Anderson', 'randers@iu.edu', 'Marketing', 'Sophomore'),
('Joshua Thomas', 'jthomas@iu.edu', 'Computer Science', 'Freshman');

-- Insert Events
-- Author: Shreyash Nadgouda
INSERT INTO Events (event_title, event_description, event_date, start_time, end_time, category, organizer_id, location_id, max_attendees, status) VALUES
('AI/ML Career Fair', 'Meet with tech companies recruiting for AI and Machine Learning positions. Bring your resume!', '2025-11-15', '10:00', '16:00', 'Career', 1, 1, 150, 'Active'),
('Data Science Workshop: Python for Analytics', 'Hands-on workshop covering pandas, numpy, and data visualization techniques.', '2025-11-12', '14:00', '17:00', 'Workshop', 1, 2, 80, 'Active'),
('Kelley Networking Night', 'Connect with alumni and business professionals. Business casual attire recommended.', '2025-11-18', '18:00', '21:00', 'Career', 2, 3, 200, 'Active'),
('International Food Festival', 'Celebrate diversity through food! Sample cuisines from around the world.', '2025-11-20', '12:00', '15:00', 'Cultural', 8, 4, 300, 'Active'),
('Introduction to Cloud Computing', 'Learn about AWS, Azure, and Google Cloud Platform fundamentals.', '2025-11-14', '15:00', '17:00', 'Seminar', 1, 2, 80, 'Active'),
('Study Abroad Information Session', 'Learn about study abroad opportunities and application process.', '2025-11-16', '17:00', '19:00', 'Academic', 7, 5, 120, 'Active'),
('Mental Health Awareness Week Kickoff', 'Join us for activities promoting student mental health and wellness.', '2025-11-13', '13:00', '16:00', 'Social', 4, 6, 60, 'Active'),
('Entrepreneurship Speaker Series', 'Hear from successful startup founders about their journey.', '2025-11-19', '18:30', '20:30', 'Seminar', 2, 8, 250, 'Active'),
('Hackathon 2025', '48-hour coding competition with prizes. Form teams or join solo!', '2025-11-22', '18:00', '18:00', 'Academic', 1, 1, 150, 'Active'),
('Film Screening: Documentary Night', 'Watch and discuss award-winning documentaries.', '2025-11-21', '19:00', '22:00', 'Cultural', 5, 9, 40, 'Active'),
('Basketball Game Watch Party', 'Cheer on the Hoosiers! Free pizza and refreshments.', '2025-11-17', '19:00', '22:00', 'Sports', 8, 10, 5000, 'Active'),
('Resume Review Workshop', 'Get your resume reviewed by career counselors and industry professionals.', '2025-11-11', '10:00', '13:00', 'Career', 2, 3, 200, 'Active');

-- Insert RSVPs
-- Author: Shubham Khupse
INSERT INTO RSVPs (user_id, event_id, rsvp_status, attendance_status) VALUES
(1, 1, 'Confirmed', 'Pending'), (2, 1, 'Confirmed', 'Pending'), (3, 1, 'Confirmed', 'Pending'),
(5, 1, 'Confirmed', 'Pending'), (7, 1, 'Confirmed', 'Pending'),
(1, 2, 'Confirmed', 'Pending'), (2, 2, 'Confirmed', 'Pending'), (4, 2, 'Confirmed', 'Pending'),
(7, 2, 'Confirmed', 'Pending'), (4, 3, 'Confirmed', 'Pending'), (9, 3, 'Confirmed', 'Pending'),
(14, 3, 'Confirmed', 'Pending'), (1, 4, 'Confirmed', 'Pending'), (3, 4, 'Confirmed', 'Pending'),
(6, 4, 'Confirmed', 'Pending'), (10, 4, 'Confirmed', 'Pending'), (12, 4, 'Confirmed', 'Pending'),
(3, 5, 'Confirmed', 'Pending'), (5, 5, 'Confirmed', 'Pending'), (6, 5, 'Confirmed', 'Pending'),
(12, 6, 'Confirmed', 'Pending'), (8, 6, 'Confirmed', 'Pending'), (11, 7, 'Confirmed', 'Pending'),
(13, 7, 'Confirmed', 'Pending'), (4, 8, 'Confirmed', 'Pending'), (5, 8, 'Confirmed', 'Pending'),
(8, 8, 'Confirmed', 'Pending'), (1, 9, 'Confirmed', 'Pending'), (2, 9, 'Confirmed', 'Pending'),
(3, 9, 'Confirmed', 'Pending'), (6, 9, 'Confirmed', 'Pending'), (15, 9, 'Confirmed', 'Pending'),
(10, 10, 'Confirmed', 'Pending'), (12, 10, 'Confirmed', 'Pending'), (1, 11, 'Confirmed', 'Pending'),
(9, 11, 'Confirmed', 'Pending'), (15, 11, 'Confirmed', 'Pending'), (1, 12, 'Confirmed', 'Pending'),
(4, 12, 'Confirmed', 'Pending'), (5, 12, 'Confirmed', 'Pending'), (7, 12, 'Confirmed', 'Pending'),
(8, 12, 'Confirmed', 'Pending');

-- =====================================================
-- VERIFICATION QUERIES
-- =====================================================

-- Verify table creation and data
SELECT 'Total Users: ' || COUNT(*) as result FROM Users;
SELECT 'Total Departments: ' || COUNT(*) as result FROM Departments;
SELECT 'Total Locations: ' || COUNT(*) as result FROM Locations;
SELECT 'Total Events: ' || COUNT(*) as result FROM Events;
SELECT 'Total RSVPs: ' || COUNT(*) as result FROM RSVPs;
