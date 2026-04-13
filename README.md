# TaskFlow: Elite Task Manager

TaskFlow is a premium, aesthetically pleasing Task Manager web application designed to help users organize, track, and evaluate their productivity in style. Featuring a vibrant **Pink and Blue Glassmorphism** design, it provides real-time daily efficiency analytics and a seamless user experience.

![Elite Task Manager Dashboard](https://raw.githubusercontent.com/promarc05-cell/task_manager/main/static/images/screenshot.png) *(Note: Replace with actual screenshot link if available)*

## ✨ Key Features

- **Productivity Analytics**: A dynamic progress ring calculates your daily efficiency (Completed / Total Tasks).
- **Glassmorphism UI**: High-end, translucent interface with smooth gradients and modern styling.
- **Date-First Organization**: Manage tasks day-by-day. Tasks default to "Today" on creation.
- **Interactive Checkboxes**: Real-time status updates with rewarding animations.
- **Full CRUD Support**: Add, view, edit, and delete tasks with ease.
- **Responsive Design**: Optimized for both desktop and tablet viewing.

## 🛠️ Technology Stack

- **Backend**: [Flask](https://flask.palletsprojects.com/) (Python)
- **Database**: [SQLite](https://www.sqlite.org/) with [SQLAlchemy](https://www.sqlalchemy.org/) ORM
- **Frontend**: Vanilla HTML5, CSS3 (Custom Variables & Gradients), and JavaScript (ES6+)
- **Icons**: [Feather Icons](https://feathericons.com/)

## 🚀 Getting Started

### Prerequisites
- Python 3.8+
- pip (Python package manager)

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/promarc05-cell/task_manager.git
   cd task_manager
   ```

2. **Install dependencies:**
   ```bash
   pip install flask flask-sqlalchemy
   ```

3. **Run the application:**
   ```bash
   python app.py
   ```

4. **Access the app:**
   Open your browser and navigate to `http://127.0.0.1:5000`.

## 📁 Project Structure

```text
/
├── app.py             # Flask application & API routes
├── models.py          # SQLAlchemy Database models
├── instance/          # SQLite database storage
├── static/
│   ├── css/style.css  # Premium Glassmorphism styling
│   └── js/main.js     # Frontend logic & analytics
└── templates/
    └── index.html     # Main dashboard structure
```

## 📝 License
This project is open-source and available under the MIT License.
