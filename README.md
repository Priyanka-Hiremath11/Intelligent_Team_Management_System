# Intelligent Team Management System

An intelligent full-stack web application designed to simplify team collaboration, project coordination, task allocation, and progress tracking. The system provides a centralized platform where administrators and team members can manage projects, assign tasks, monitor daily progress, and improve team productivity.

## 🚀 Features

- **User Authentication:** Secure user login and authentication.
- **Team Management:** Organize and manage teams.
- **Project Management:** Create, manage, and track projects.
- **Task Assignment:** Assign tasks to team members and monitor their status.
- **Daily Progress Tracking:** Record and review daily work updates.
- **Task Monitoring:** View assigned tasks and track completion.
- **RESTful APIs:** Backend APIs built using Django REST Framework.
- **AI-Powered Enhancements:** Planned intelligent suggestions based on team members' skills, task progress, and performance.

## 🛠️ Tech Stack

**Frontend**
- React.js
- JavaScript
- HTML5
- CSS3

**Backend**
- Python
- Django
- Django REST Framework

**Database**
- MySQL

**Tools**
- Git
- GitHub
- Visual Studio Code

## 📂 Project Structure

```text
Intelligent_Team_Management_System/
│
├── backend/
│   ├── manage.py
│   ├── teams/
│   └── ...
│
├── frontend/
│   ├── src/
│   ├── public/
│   └── ...
│
└── README.md
```

*Note: Adjust the folder structure above to match the actual repository.*

## ⚙️ Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/Priyanka-Hiremath11/Intelligent_Team_Management_System.git

cd Intelligent_Team_Management_System
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create and activate a virtual environment:

```bash
python -m venv venv
```

Activate it on Windows:

```bash
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

### 3. Database Configuration

- Install and configure MySQL.
- Create a database for the project.
- Update the database credentials in Django's settings.
- Run migrations:

```bash
python manage.py makemigrations
python manage.py migrate
```

### 4. Run the Backend Server

```bash
python manage.py runserver
```

The backend will be available at:

`http://127.0.0.1:8000/`

### 5. Frontend Setup

Open another terminal and navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the React development server:

```bash
npm start
```

*Use the frontend start command configured in your package.json if it differs.*

## 🎯 Project Objective

The primary objective of this project is to provide an efficient team management solution that reduces manual coordination, improves task visibility, and enables better project tracking.

The system also aims to incorporate intelligent features that can help teams make better decisions based on skills, workload, and performance.

## 🔮 Future Enhancements

- AI-based task recommendations.
- Intelligent team member allocation.
- Performance and productivity analytics.
- Automated progress insights.
- Real-time notifications.
- Improved reporting and dashboards.

## 👩‍💻 Developer

**Priyanka Hiremath**

GitHub: [Priyanka-Hiremath11](https://github.com/Priyanka-Hiremath11)

---

⭐ If you find this project interesting, consider giving the repository a star!
