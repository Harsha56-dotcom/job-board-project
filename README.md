# 🚀 Full-Stack Job Board Application

A robust full-stack web application developed for the Informatics Institute of Technology (IIT) curriculum. This project demonstrates end-to-end development, from relational database design to a responsive React user interface.

## 🌟 Core Features
- **Public Job Board:** Responsive UI with real-time filtering (Full-time, Part-time, Remote).
- **Recruiter Portal:** Dashboard for CRUD management (Create, Read, Update, Delete) of job listings.
- **Relational Data Management:** Application tracking system with foreign key relationships between `Jobs` and `Applications` tables.
- **Dynamic Routing:** Seamless navigation using React Router.

## 🛠️ Technical Stack
- **Frontend:** React (Vite), Tailwind CSS, React Router
- **Backend:** Node.js, Express.js
- **Database:** MySQL
- **Architecture:** MVC (Model-View-Controller) Pattern

## 📈 Database Schema
The system utilizes a relational schema to ensure data integrity:
- `jobs`: Stores listing details.
- `applications`: Stores applicant data, linked via `job_id` (Foreign Key).
- **Security:** `ON DELETE CASCADE` used for automatic cleanup of application records.

## 🚀 How to Run
1. **Clone:** `git clone https://github.com/YOUR_USERNAME/job-board-project.git`
2. **Backend:** 
   - `cd backend`
   - Create a `.env` file (DB_HOST, DB_USER, DB_PASSWORD, DB_NAME)
   - `npm install && npm run dev`
3. **Frontend:**
   - `cd frontend`
   - `npm install && npm run dev`

---
*Built with passion for software engineering.*
