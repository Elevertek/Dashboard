Eleveratek.com — AI-Powered LMS Dashboard

This project is an enterprise-grade AI-powered Learning Management System dashboard built for Eleveratek.com.
It includes a complete authentication system, responsive UI components, real working dashboard modules, and AI-assisted content creation features.

The goal is simple. Deliver a professional dashboard that matches real SaaS quality standards.

🚀 Tech Stack

React / Next.js (depending on your implementation)

TypeScript (optional)

Tailwind / CSS

React Router (if using React)

Context API / Redux (for global state)

Chart.js or Recharts

Firebase / Supabase / Custom API (your choice for backend)

🎨 Branding

Primary colors:

#F9919F

#B772FF
Gradient: mix both for buttons, headers, accents.

UI style:

Light theme

Modern cards

Soft shadows

Smooth animations

Clean sidebar navigation

🔐 Authentication System

The dashboard includes full working authentication:

Login Page

Left side: Full-height LMS/AI illustration

Right side: login form

Email + password

Proper validation + error messages

Register Page

Name

Email

Password

Confirm Password

Role selection: Student / Instructor / Admin

Forgot Password

Email input

Reset flow UI

📊 Dashboard Overview

The main dashboard includes:

Total students

Total courses

Active learners

Performance score

Course completion metrics

AI suggestions panel

Line, bar, pie, and progress charts

Recent activity feed

🧠 Core AI Features
AI Course Builder

Upload: PDF / Text / Docs

AI auto-generates:

Modules

Lessons

Summaries

Quizzes

Suggestions

Editable and savable output

📘 Course Management

Create / edit / delete courses

Add modules, lessons, files, videos

Publish / unpublish

Course analytics

Course details page

🧑‍🎓 Student Management

Student profiles

Enrollments

Completion data

Progress history

🧑‍🏫 Instructor Management

Instructor profile

Managed courses

Insights & analytics

📝 Quizzes & Assignments

AI-generated quizzes

Manual quiz builder

Auto-grading logic

Student score tracking

📈 Analytics Module

Real-time engagement

Learner activity heatmaps

Predictions

Content effectiveness charts

Course performance reports

🏆 Gamification System

Badges

XP points

Streak tracking

Leaderboards

🧾 Certificates

Auto-generated certificate templates

Download as PDF

Student completion recognition

💬 Messages / Inbox

Instructor ↔ Student communication

Notifications panel

System alerts

⚙️ Settings

Profile update

Password update

Theme preferences

Notification controls

Activity log

🌙 Extra Features

Dark mode

Global search bar

Responsive design (mobile/tablet optimized)

Sidebar collapse

Lazy loading for performance

Preloader animation

📁 Recommended Folder Structure
/src
  /assets
  /components
  /layouts
  /modules
  /pages
    /auth
    /dashboard
    /courses
    /students
    /instructors
    /analytics
  /context
  /hooks
  /utils
  /services

🛠 Setup & Installation

Clone the repository:

git clone https://github.com/yourusername/eleveratek-dashboard.git
cd eleveratek-dashboard


Install dependencies:

npm install


Run the development server:

npm run dev


For production:

npm run build
npm run start

📌 Environment Variables

Create a .env file:

VITE_API_KEY=
VITE_AUTH_DOMAIN=
VITE_DB_URL=
VITE_STORAGE_BUCKET=


(Or Next.js env keys if using Next.)

🤝 Contributing

Pull requests are welcome. Follow clean code practices and proper commit messages.

📄 License

This project is licensed under the MIT License.

📧 Contact

For collaboration or support:
Eleveratek Team
info@eleveratek.com
