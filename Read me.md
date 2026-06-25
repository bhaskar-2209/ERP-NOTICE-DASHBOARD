# 📢 ERP College Notice Board

A simple College Notice Board module developed using **React.js** and **Node.js (Express.js)**. The application allows students, HODs, and Admins to view college notices while providing role-based access for creating new notices.

---

## 🚀 Features

- 📋 View all college notices
- 👨‍🎓 Student can view notices
- 👨‍🏫 HOD can create and view notices
- 👨‍💼 Admin can create and view notices
- 🔒 Role-based access control
- ⚡ REST API integration
- 🎨 Responsive user interface

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3

### Backend
- Node.js
- Express.js
- CORS

---

## 📁 Project Structure

```
ERP Dashboard/
│
├── backend/
│   ├── data/
│   │   └── notices.js
│   ├── routes/
│   │   └── noticeRoutes.js
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── src/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone <repository-link>
```

### 2. Navigate to the project

```bash
cd ERP-Dashboard
```

---

## ▶️ Run Backend

```bash
cd backend
npm install
node server.js
```

Backend runs at:

```
http://localhost:5000
```

---

## ▶️ Run Frontend

Open a new terminal.

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at:

```
http://localhost:5173
```

---

## 📡 API Endpoints

### Get All Notices

```
GET /notices
```

Returns all available notices.

---

### Add New Notice

```
POST /notices?role=admin
```

or

```
POST /notices?role=hod
```

Only **Admin** and **HOD** can create notices.

---

## 👥 Roles

| Role | View Notices | Add Notice |
|------|--------------|------------|
| Student | ✅ | ❌ |
| HOD | ✅ | ✅ |
| Admin | ✅ | ✅ |

---

## 📸 Screenshots

- College Notice Board
- Notice List
- Admin View
- Student View

(Add screenshots here if required.)

---

## 🎯 Future Improvements

- User Authentication (JWT)
- MongoDB Database
- Login System
- Edit/Delete Notices
- Department-wise Filtering
- Search Functionality
- Rich Text Notice Editor

---

## 📚 Learning Outcomes

- React Components
- React Hooks (`useState`, `useEffect`)
- REST API Integration
- Express.js Routing
- Role-Based Authorization
- Frontend & Backend Communication

---

## 👨‍💻 Developed By

**Bhaskar Tyagi**

B.Tech CSE (Data Science)

Raj Kumar Goel Institute of Technology (RKGIT)

---

## 📄 License

This project is developed for educational and learning purposes.