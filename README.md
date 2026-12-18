Frontend URL - https://portfolio-web-rcnh.onrender.com
Backend  URL - https://portfolio-api-7zsm.onrender.com
Repository URL - https://github.com/mosesmuthuma/portfolio-system

Moses Muthuma — Full-Stack Portfolio System

A containerized full-stack personal portfolio showcasing software engineering projects, technical skills, CV, and a working contact form backed by MySQL 8.

 Tech Stack
- Frontend: React, Vite, Tailwind CSS (`portfolio_web`)
- Backend: Node.js, Express.js (`portfolio_api`)
- Database: MySQL 8.0 (`portfolio_mysql`, configured with `TZ=Africa/Nairobi`)
- Infrastructure: Docker & Docker Compose

Features
- Interactive project cards with detail modals and live/repository links
- Animated typewriter role header and responsive layout
- Direct contact channels: Gmail compose link, WhatsApp (`wa.me`), and GitHub
- Persistent contact form saving inquiries to MySQL (`contact_messages`)

Project Structure
```text
portfolio-system/
├── frontend/           React + Vite UI
├── backend/            Node.js + Express API
├── database/init/      MySQL schema and seed script
├── docker-compose.yml  Multi-container orchestration
├── .env.example        Environment variable template
└── .gitignore

