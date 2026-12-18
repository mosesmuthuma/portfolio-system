CREATE DATABASE IF NOT EXISTS moses_portfolio;
USE moses_portfolio;

-- 1. Profile & Hero Typing Roles
CREATE TABLE IF NOT EXISTS profile (
  id INT PRIMARY KEY AUTO_INCREMENT,
  full_name VARCHAR(120) NOT NULL,
  tagline VARCHAR(255) NOT NULL,
  bio TEXT NOT NULL,
  location VARCHAR(120) NOT NULL,
  cv_url VARCHAR(500) NOT NULL,
  github_url VARCHAR(255) NOT NULL,
  email VARCHAR(150) NOT NULL,
  whatsapp_number VARCHAR(30) NOT NULL,
  avatar_path VARCHAR(255) NOT NULL
);

CREATE TABLE IF NOT EXISTS hero_roles (
  id INT PRIMARY KEY AUTO_INCREMENT,
  role_title VARCHAR(120) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

-- 2. Skills (Grouped by 'tech_stack' vs 'tools')
CREATE TABLE IF NOT EXISTS skills (
  id INT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(80) NOT NULL,
  category ENUM('tech_stack', 'tools') NOT NULL,
  proficiency VARCHAR(50) NOT NULL,
  description VARCHAR(255) NOT NULL,
  sort_order INT NOT NULL DEFAULT 0
);

-- 3. Projects & Normalized Tech Tags
CREATE TABLE IF NOT EXISTS projects (
  id INT PRIMARY KEY AUTO_INCREMENT,
  slug VARCHAR(120) UNIQUE NOT NULL,
  title VARCHAR(180) NOT NULL,
  short_summary VARCHAR(300) NOT NULL,
  full_description TEXT NOT NULL,
  features_json JSON NOT NULL,
  github_url VARCHAR(300),
  live_demo_url VARCHAR(300),
  image_path VARCHAR(255) NOT NULL,
  featured BOOLEAN NOT NULL DEFAULT TRUE,
  sort_order INT NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS project_tags (
  id INT PRIMARY KEY AUTO_INCREMENT,
  project_id INT NOT NULL,
  tag_name VARCHAR(60) NOT NULL,
  FOREIGN KEY (project_id) REFERENCES projects(id) ON DELETE CASCADE
);

-- 4. Contact Form Submissions
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT PRIMARY KEY AUTO_INCREMENT,
  sender_name VARCHAR(120) NOT NULL,
  sender_email VARCHAR(150) NOT NULL,
  subject VARCHAR(200) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Seed Profile
INSERT INTO profile (full_name, tagline, bio, location, cv_url, github_url, email, whatsapp_number, avatar_path)
VALUES (
  'Moses Muthuma',
  'Building reliable full-stack systems, real-time web apps, and clean user experiences.',
  'Motivated and detail-oriented Computer Science graduate from The Presbyterian University of East Africa with hands-on experience building full-stack MERN and Next.js applications, REST APIs, WebSocket services, and containerized SQL/NoSQL systems.',
  'Kikuyu, Nairobi, Kenya',
  'https://docs.google.com/document/d/1pc6_SmoClgZNqLBR5ADuo4un8zaSnV-5RNlZyZzjK_k/edit?usp=sharing',
  'https://github.com/mosesmuthuma',
  'mosesmuthuma9@gmail.com',
  '254793060334',
  '/images/moses-portrait.jpeg'
);

-- Seed Hero Typing Roles
INSERT INTO hero_roles (role_title, sort_order) VALUES
  ('Full-Stack Software Engineer', 1),
  ('MERN & Next.js Developer', 2),
  ('Backend & API Architect', 3),
  ('Computer Science Graduate', 4);

-- Seed Skills
INSERT INTO skills (name, category, proficiency, description, sort_order) VALUES
  ('React.js & Next.js', 'tech_stack', 'Advanced', 'Component-driven UIs, App Router, state management, and responsive layouts.', 1),
  ('Node.js & Express.js', 'tech_stack', 'Advanced', 'RESTful API design, middleware architecture, authentication, and server logic.', 2),
  ('JavaScript (ES6+) & TypeScript', 'tech_stack', 'Advanced', 'Strongly typed full-stack application logic and asynchronous workflows.', 3),
  ('MySQL & Relational Design', 'tech_stack', 'Intermediate', 'Normalized schemas, foreign keys, joins, and pooled SQL queries.', 4),
  ('MongoDB & Mongoose', 'tech_stack', 'Advanced', 'Document modeling, indexing, aggregation, and persistent app storage.', 5),
  ('Socket.IO & WebSockets', 'tech_stack', 'Intermediate', 'Bi-directional real-time event streams, rooms, and presence tracking.', 6),
  ('Tailwind CSS & HTML5/CSS3', 'tech_stack', 'Advanced', 'Clean light-theme design systems, utility styling, and smooth motion.', 7),
  ('Docker & Docker Compose', 'tools', 'Intermediate', 'Multi-container orchestration, volumes, networks, and reproducible environments.', 1),
  ('Git & GitHub', 'tools', 'Advanced', 'Branching workflows, pull requests, repository automation, and REST API integration.', 2),
  ('VS Code & Thunder Client', 'tools', 'Advanced', 'Rapid API endpoint testing, debugging, and structured full-stack development.', 3),
  ('MongoDB Compass & MySQL CLI', 'tools', 'Intermediate', 'Database inspection, query testing, and schema administration.', 4);

-- Seed Projects
INSERT INTO projects (slug, title, short_summary, full_description, features_json, github_url, live_demo_url, image_path, featured, sort_order)
VALUES
(
  'tour-booking-management-system',
  'Tour Booking & Travel Management System',
  'Full-stack travel planning and tour reservation platform with destination discovery, package comparison, online booking, and an admin management dashboard.',
  'A full-stack web application designed to simplify and modernize the travel planning and tour reservation experience. Enables users to explore travel destinations, browse available tour packages, compare accommodation and travel options, and complete bookings through an intuitive responsive interface, backed by an administrative dashboard for managing packages, destinations, and reservations.',
  JSON_ARRAY(
    'Destination discovery and tour package browsing',
    'Search, filtering, and category-based navigation',
    'Detailed tour descriptions, pricing, and travel information',
    'Online booking and reservation management',
    'Payment integration and booking confirmation',
    'User authentication and authorization',
    'Administrative dashboard for managing tours, destinations, and reservations',
    'Responsive user interface for desktop and mobile devices'
  ),
  'https://github.com/mosesmuthuma/travel-office-system',
  NULL,
  '/images/project-tour.jpg',
  TRUE,
  1
),
(
  'realtime-chat-application',
  'Real-Time Chat Application',
  'Instant WebSocket messaging platform built with Node.js, Express, Socket.IO, and MongoDB featuring dynamic rooms, live presence, and unread notifications.',
  'A full-stack real-time messaging application developed to provide seamless communication between users through instant message delivery and dynamic chat rooms. Leverages WebSocket technology via Socket.IO to exchange messages, create custom channels, track online users, display typing indicators, and persist message history in MongoDB.',
  JSON_ARRAY(
    'Real-time messaging with instant message delivery using Socket.IO',
    'Dynamic chat rooms and custom channel creation',
    'Online user presence and username tracking',
    'Unread message notifications and background activity tracking',
    'Typing indicators for improved communication',
    'Persistent chat history and message retrieval using MongoDB',
    'User session and identity tracking using localStorage',
    'Interactive chat interface with dynamic sidebar visibility'
  ),
  'https://github.com/mosesmuthuma/realtime_chat',
  'https://realtime-chat-ap68.onrender.com',
  '/images/project-chat.jpg',
  TRUE,
  2
),
(
  'ai-git-release-note-generator',
  'AI-Powered Git Release Note Generator',
  'Developer productivity tool combining Next.js, TypeScript, GitHub REST API, and Google Gemini AI to transform raw commit histories into structured Markdown release notes.',
  'An intelligent, full-stack developer productivity tool designed to automate the creation of professional software release notes from GitHub repository commit histories. Integrates the GitHub REST API with Google Gemini AI to retrieve, analyze, categorize, and transform raw commit messages into structured, readable Markdown release documentation.',
  JSON_ARRAY(
    'Automated GitHub commit retrieval through GitHub REST API integration',
    'Google Gemini AI integration for intelligent commit analysis',
    'Automatic categorization of commits into features and bug fixes',
    'Structured and professionally formatted Markdown release notes',
    'One-click export of generated release documentation',
    'Next.js App Router server-side API routes for backend processing'
  ),
  'https://github.com/mosesmuthuma/ai-git-release-note-generator',
  NULL,
  '/images/project-ai-notes.jpg',
  TRUE,
  3
);

-- Seed Project Tags
INSERT INTO project_tags (project_id, tag_name) VALUES
  (1, 'React.js'), (1, 'Node.js'), (1, 'Express.js'), (1, 'MongoDB'), (1, 'REST API'), (1, 'Stripe'),
  (2, 'Node.js'), (2, 'Express.js'), (2, 'Socket.IO'), (2, 'MongoDB'), (2, 'JavaScript'),
  (3, 'Next.js'), (3, 'TypeScript'), (3, 'React.js'), (3, 'Gemini AI'), (3, 'GitHub API'), (3, 'Tailwind CSS');