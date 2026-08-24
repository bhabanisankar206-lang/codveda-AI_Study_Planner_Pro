# 🎓 AI Study Planner Pro

 A personalized study planning and productivity web application designed to help students organize their studies, manage tasks, plan learning activities, track study sessions, and maintain consistent learning habits.

---

## 📌 Overview

**AI Study Planner Pro** is a full-stack web application designed to make student study management easier, smarter, and more organized.

The application provides a personalized dashboard where each registered user can manage their own study-related information. User-specific data is isolated so that one user cannot access another user's tasks, study sessions, or dashboard information.

The project combines a modern **React.js frontend** with a **Django REST API backend** to provide authentication, personalized study management, task tracking, AI-assisted study planning, focus sessions, and productivity tracking.

---

## ✨ Features

### 🔐 User Authentication

* User registration
* User login
* User logout
* Token-based authentication
* User-specific authentication
* Protected dashboard
* Personalized dashboard for each registered user
* User data isolation

### 📊 Personalized Dashboard

* Displays information for the currently logged-in user
* Shows personal study statistics
* Displays personal study tasks
* Displays personal study sessions
* Shows study progress
* Prevents users from accessing another user's dashboard data

### 🤖 AI Study Planner

* Generate personalized study plans using AI
* Create plans according to subject and study requirements
* Generate structured day-by-day study activities
* Organize learning topics into a study schedule
* Add AI-generated study activities to the task manager
* Helps students create a more structured learning routine

### 📝 Study Task Management

* Create study tasks
* Manage personal tasks
* Track task completion status
* Organize study activities
* Set task due dates
* View upcoming tasks
* Track completed and pending tasks
* User-specific task storage

### 📚 Study Session Management

* Create study sessions
* Schedule study activities
* Select study dates
* Set study start and end times
* Track completed study sessions
* Manage personal study schedules

### ⏱️ Focus Session / Study Timer

* Focus mode
* Start and pause study sessions
* Reset timer
* Custom focus duration
* Track completed focus sessions
* Improve concentration and productivity

### 📈 Progress Tracking

* Track study progress
* Monitor completed tasks
* Monitor completed study sessions
* View daily productivity
* View study statistics
* Track learning consistency

### 🎨 Modern User Interface

* Clean dashboard interface
* Responsive design
* Interactive components
* User-friendly navigation
* Modern icons and visual elements
* Organized study-management interface

---

## 🛠️ Technologies Used

### Frontend

* React.js
* JavaScript
* HTML5
* CSS3
* Axios
* React Icons

### Backend

* Python
* Django
* Django REST Framework
* REST API
* Token Authentication

### Database

* Django-supported database
* Database management through Django ORM

### Development Tools

* Visual Studio Code
* Git
* GitHub
* npm
* Python
* pip

---

## 🏗️ Project Architecture

```text
AI_Study_Planner_Pro/
│
├── backend/
│   ├── manage.py
│   ├── requirements.txt
│   └── ...
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   │   ├── AIPlanner.js
│   │   │   ├── Dashboard.js
│   │   │   ├── Login.js
│   │   │   └── Register.js
│   │   │
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── styles/
│   │   ├── App.js
│   │   └── index.js
│   │
│   ├── package.json
│   └── ...
│
├── .gitignore
└── README.md
```

---

## 🔄 Application Workflow

```text
                ┌─────────────────┐
                │      User       │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Register / Login│
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │   Backend API   │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Authenticated   │
                │     User        │
                └────────┬────────┘
                         │
                         ▼
                ┌─────────────────┐
                │ Personalized    │
                │    Dashboard    │
                └────────┬────────┘
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
     Study Tasks    AI Study Planner   Sessions
          │              │              │
          └──────────────┼──────────────┘
                         ▼
                  Focus Timer &
                 Progress Tracking
```

---

## 🔑 User Data Isolation

One of the important features of this project is **user-specific data isolation**.

After registration and login, the application identifies the currently authenticated user and retrieves only that user's information.

For example:

```text
User A
 ├── Dashboard
 ├── Tasks
 └── Study Sessions

User B
 ├── Dashboard
 ├── Tasks
 └── Study Sessions
```

User A cannot automatically see User B's study data, and User B cannot automatically see User A's study data.

The backend associates user-related data with the authenticated account, while the frontend displays the information belonging to the currently logged-in user.

This ensures that every user receives a **personalized dashboard and isolated study-management experience**.

---

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/bhabanisankar206-lang/AI_Study_Planner_Pro.git
```

Move into the project directory:

```bash
cd AI_Study_Planner_Pro
```

---

# ⚙️ Backend Setup

Open a terminal inside the project folder.

```bash
cd backend
```

Create a Python virtual environment:

### Windows

```bash
python -m venv venv
```

Activate it:

```bash
venv\Scripts\activate
```

Install the required dependencies:

```bash
pip install -r requirements.txt
```

Run database migrations:

```bash
python manage.py migrate
```

Start the backend server:

```bash
python manage.py runserver
```

The backend will normally run at:

```text
http://127.0.0.1:8000/
```

---

# 💻 Frontend Setup

Open another terminal.

Move to the frontend directory:

```bash
cd frontend
```

Install the required packages:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

The frontend will normally run at:

```text
http://localhost:3000/
```

---

## 🖥️ Running the Complete Project

The project requires **two terminals**.

### Terminal 1 — Backend

```bash
cd AI_Study_Planner_Pro
cd backend
venv\Scripts\activate
python manage.py runserver
```

### Terminal 2 — Frontend

```bash
cd AI_Study_Planner_Pro
cd frontend
npm start
```

Then open the frontend in your browser:

```text
http://localhost:3000/
```

---

## 👤 Example User Flow

```text
1. Open the application
        ↓
2. Create an account
        ↓
3. Login
        ↓
4. Open personalized dashboard
        ↓
5. Generate an AI study plan
        ↓
6. Add study activities to tasks
        ↓
7. Create / manage study sessions
        ↓
8. Start focus sessions
        ↓
9. Track study progress
        ↓
10. Logout
```

---

## 🔒 Security Considerations

Before deploying this project publicly, make sure that:

* Secret keys are not committed to GitHub.
* Database credentials are not committed.
* API credentials are not committed.
* `.env` files are excluded from Git.
* Debug mode is disabled in production.
* Production CORS settings are configured correctly.
* Authentication and authorization are properly configured.
* User-specific data is properly protected at the backend level.

---

## 📁 Important Files

| File / Folder              | Purpose                                                |
| -------------------------- | ------------------------------------------------------ |
| `frontend/`                | React frontend application                             |
| `frontend/src/pages/`      | Main application pages                                 |
| `frontend/src/components/` | Reusable React components                              |
| `frontend/src/services/`   | API communication                                      |
| `frontend/src/styles/`     | CSS styling                                            |
| `backend/`                 | Django backend                                         |
| `backend/manage.py`        | Django project management                              |
| `backend/requirements.txt` | Python dependencies                                    |
| `.gitignore`               | Prevents unnecessary/private files from being uploaded |
| `README.md`                | Project documentation                                  |

---

## 🎯 Future Improvements

The core AI study-planning functionality is already implemented. Future improvements may include:

* 📈 Advanced productivity analytics
* 📊 Detailed study progress charts
* 🔔 Study reminders and notifications
* 📅 Calendar integration
* 🧠 AI-based weak-topic analysis
* 📝 Automatic revision scheduling
* 📱 Improved mobile responsiveness
* 🌐 Cloud deployment
* 👥 Collaborative study groups
* 🏆 Gamification and achievement system
* 📧 Email notifications
* 🔄 Adaptive study plans based on long-term performance

---

## 📸 Screenshots

![alt text](<Screenshot (136).png>)
![alt text](<Screenshot (137).png>)
![alt text](<Screenshot (138).png>)
![alt text](<Screenshot (139).png>)
![alt text](<Screenshot (140).png>)
![alt text](<Screenshot (141).png>)
![alt text](<Screenshot (142).png>)
![alt text](<Screenshot (143).png>)

```

---

## 👨‍💻 Author

**Bhabani Sankar Das**
