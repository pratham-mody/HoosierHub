-- =====================================================
-- HoosierHub: Sample Data Insertion Script
-- DML (Data Manipulation Language) Operations
-- Author: Shreyash Nadgouda
-- Date: November 2025
-- =====================================================

-- =====================================================
-- INSERT: Populate Departments Table
-- Author: Shreyash Nadgouda
-- =====================================================
INSERT INTO Departments (department_name, contact_email, phone, website) VALUES
('Luddy School of Informatics, Computing, and Engineering', 'luddy@indiana.edu', '812-856-5754', 'https://luddy.indiana.edu'),
('Kelley School of Business', 'kelley@indiana.edu', '812-855-8100', 'https://kelley.iu.edu'),
('College of Arts and Sciences', 'cas@indiana.edu', '812-855-1821', 'https://college.indiana.edu'),
('School of Public Health', 'sph@indiana.edu', '812-855-2528', 'https://publichealth.indiana.edu'),
('Media School', 'mediaschool@indiana.edu', '812-855-9247', 'https://mediaschool.indiana.edu'),
('School of Education', 'education@indiana.edu', '812-856-8500', 'https://education.indiana.edu'),
('Hamilton Lugar School', 'hls@indiana.edu', '812-855-4191', 'https://hamiltonlugar.indiana.edu'),
('Student Activities Office', 'activities@indiana.edu', '812-855-7793', 'https://studentaffairs.indiana.edu');

-- =====================================================
-- INSERT: Populate Locations Table
-- Author: Shreyash Nadgouda
-- =====================================================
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

-- =====================================================
-- INSERT: Populate Users Table
-- Author: Shreyash Nadgouda
-- =====================================================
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

-- =====================================================
-- INSERT: Populate Events Table
-- Author: Shreyash Nadgouda
-- =====================================================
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

-- =====================================================
-- INSERT: Populate RSVPs Table
-- Author: Shreyash Nadgouda
-- =====================================================
INSERT INTO RSVPs (user_id, event_id, rsvp_status, attendance_status) VALUES
-- AI/ML Career Fair (Event 1)
(1, 1, 'Confirmed', 'Pending'),
(2, 1, 'Confirmed', 'Pending'),
(3, 1, 'Confirmed', 'Pending'),
(5, 1, 'Confirmed', 'Pending'),
(7, 1, 'Confirmed', 'Pending'),

-- Data Science Workshop (Event 2)
(1, 2, 'Confirmed', 'Pending'),
(2, 2, 'Confirmed', 'Pending'),
(4, 2, 'Confirmed', 'Pending'),
(7, 2, 'Confirmed', 'Pending'),

-- Kelley Networking Night (Event 3)
(4, 3, 'Confirmed', 'Pending'),
(9, 3, 'Confirmed', 'Pending'),
(14, 3, 'Confirmed', 'Pending'),

-- International Food Festival (Event 4)
(1, 4, 'Confirmed', 'Pending'),
(3, 4, 'Confirmed', 'Pending'),
(6, 4, 'Confirmed', 'Pending'),
(10, 4, 'Confirmed', 'Pending'),
(12, 4, 'Confirmed', 'Pending'),

-- Cloud Computing (Event 5)
(3, 5, 'Confirmed', 'Pending'),
(5, 5, 'Confirmed', 'Pending'),
(6, 5, 'Confirmed', 'Pending'),

-- Study Abroad (Event 6)
(12, 6, 'Confirmed', 'Pending'),
(8, 6, 'Confirmed', 'Pending'),

-- Mental Health (Event 7)
(11, 7, 'Confirmed', 'Pending'),
(13, 7, 'Confirmed', 'Pending'),

-- Entrepreneurship (Event 8)
(4, 8, 'Confirmed', 'Pending'),
(5, 8, 'Confirmed', 'Pending'),
(8, 8, 'Confirmed', 'Pending'),

-- Hackathon (Event 9)
(1, 9, 'Confirmed', 'Pending'),
(2, 9, 'Confirmed', 'Pending'),
(3, 9, 'Confirmed', 'Pending'),
(6, 9, 'Confirmed', 'Pending'),
(15, 9, 'Confirmed', 'Pending'),

-- Film Screening (Event 10)
(10, 10, 'Confirmed', 'Pending'),
(12, 10, 'Confirmed', 'Pending'),

-- Basketball Watch Party (Event 11)
(1, 11, 'Confirmed', 'Pending'),
(9, 11, 'Confirmed', 'Pending'),
(15, 11, 'Confirmed', 'Pending'),

-- Resume Workshop (Event 12)
(1, 12, 'Confirmed', 'Pending'),
(4, 12, 'Confirmed', 'Pending'),
(5, 12, 'Confirmed', 'Pending'),
(7, 12, 'Confirmed', 'Pending'),
(8, 12, 'Confirmed', 'Pending');

-- =====================================================
-- End of DML Script
-- =====================================================
