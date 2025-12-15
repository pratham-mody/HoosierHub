-- =====================================================
-- HoosierHub: IU Campus Event & Resource Hub
-- Database Creation Script (SQLite)
-- Created by: Shreyash Nadgouda
-- Date: November 2025
-- =====================================================

-- Drop tables if they exist (for clean recreation)
DROP TABLE IF EXISTS RSVPs;
DROP TABLE IF EXISTS Events;
DROP TABLE IF EXISTS Locations;
DROP TABLE IF EXISTS Departments;
DROP TABLE IF EXISTS Users;

-- =====================================================
-- Table: Users
-- Description: Stores student/user information
-- =====================================================
CREATE TABLE Users (
    user_id INTEGER PRIMARY KEY AUTOINCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    major VARCHAR(100),
    academic_year VARCHAR(20),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Constraints
    CONSTRAINT chk_email_format CHECK (email LIKE '%@%'),
    CONSTRAINT chk_academic_year CHECK (academic_year IN ('Freshman', 'Sophomore', 'Junior', 'Senior', 'Graduate'))
);

-- =====================================================
-- Table: Departments
-- Description: Stores IU department information
-- =====================================================
CREATE TABLE Departments (
    department_id INTEGER PRIMARY KEY AUTOINCREMENT,
    department_name VARCHAR(150) NOT NULL UNIQUE,
    contact_email VARCHAR(100),
    phone VARCHAR(20),
    website VARCHAR(255),

    -- Constraints
    CONSTRAINT chk_dept_email CHECK (contact_email IS NULL OR contact_email LIKE '%@%')
);

-- =====================================================
-- Table: Locations
-- Description: Stores building and room information
-- =====================================================
CREATE TABLE Locations (
    location_id INTEGER PRIMARY KEY AUTOINCREMENT,
    building_name VARCHAR(100) NOT NULL,
    room_number VARCHAR(20),
    address VARCHAR(255),
    capacity INTEGER,

    -- Constraints
    CONSTRAINT chk_capacity CHECK (capacity IS NULL OR capacity > 0),
    CONSTRAINT unq_building_room UNIQUE (building_name, room_number)
);

-- =====================================================
-- Table: Events
-- Description: Stores campus event information
-- =====================================================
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

    -- Foreign Keys
    FOREIGN KEY (organizer_id) REFERENCES Departments(department_id) ON DELETE RESTRICT,
    FOREIGN KEY (location_id) REFERENCES Locations(location_id) ON DELETE RESTRICT,

    -- Constraints
    CONSTRAINT chk_event_date CHECK (event_date >= DATE('2025-01-01')),
    CONSTRAINT chk_times CHECK (end_time IS NULL OR end_time > start_time),
    CONSTRAINT chk_max_attendees CHECK (max_attendees IS NULL OR max_attendees > 0),
    CONSTRAINT chk_status CHECK (status IN ('Active', 'Cancelled', 'Completed')),
    CONSTRAINT chk_category CHECK (category IN ('Academic', 'Social', 'Career', 'Sports', 'Cultural', 'Workshop', 'Seminar', 'Other'))
);

-- =====================================================
-- Table: RSVPs
-- Description: Junction table for many-to-many relationship
--              between Users and Events
-- =====================================================
CREATE TABLE RSVPs (
    rsvp_id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER NOT NULL,
    event_id INTEGER NOT NULL,
    rsvp_status VARCHAR(20) DEFAULT 'Confirmed',
    rsvp_date TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    attendance_status VARCHAR(20) DEFAULT 'Pending',

    -- Foreign Keys
    FOREIGN KEY (user_id) REFERENCES Users(user_id) ON DELETE CASCADE,
    FOREIGN KEY (event_id) REFERENCES Events(event_id) ON DELETE CASCADE,

    -- Constraints
    CONSTRAINT unq_user_event UNIQUE (user_id, event_id),
    CONSTRAINT chk_rsvp_status CHECK (rsvp_status IN ('Confirmed', 'Cancelled', 'Waitlist')),
    CONSTRAINT chk_attendance CHECK (attendance_status IN ('Pending', 'Attended', 'No-Show'))
);

-- =====================================================
-- Create Indexes for Performance Optimization
-- =====================================================

-- Index on Users email for login/search operations
CREATE INDEX idx_users_email ON Users(email);

-- Index on Events date and category for filtering
CREATE INDEX idx_events_date ON Events(event_date);
CREATE INDEX idx_events_category ON Events(category);
CREATE INDEX idx_events_organizer ON Events(organizer_id);
CREATE INDEX idx_events_location ON Events(location_id);

-- Index on Locations for search operations
CREATE INDEX idx_locations_building ON Locations(building_name);

-- Index on RSVPs for quick lookup
CREATE INDEX idx_rsvps_user ON RSVPs(user_id);
CREATE INDEX idx_rsvps_event ON RSVPs(event_id);
CREATE INDEX idx_rsvps_status ON RSVPs(rsvp_status);

-- =====================================================
-- End of DDL Script
-- =====================================================
