# 📚 LibraFlow - Library Management System

LibraFlow is a MERN Stack based Library Management System designed to simplify library operations and provide an organized experience for students and administrators.

## 🚀 Features

### 👨‍🎓 User Features
- User Registration and Login
- Email OTP Verification
- Browse Available Books
- User Dashboard
- Profile Management
- View Issued Books
- Fine Information

### 👨‍💼 Admin Features
- Admin Dashboard
- Manage Books
- Manage Users
- Manage Book Issues
- Fine Management

## 🛠️ Tech Stack

**Frontend**
- React.js
- Vite
- CSS
- JavaScript

**Backend**
- Node.js
- Express.js
- REST API
- JWT Authentication

**Database**
- MongoDB
- Mongoose

## 📁 Project Structure

```text
LibraFlow/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   └── server.js
│
├── frontend/
│   ├── public/
│   ├── src/
│   └── package.json
│
├── .gitignore
└── README.md
```

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/ankitkumar7372/LibraFlow
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Configure your environment variables in a `.env` file.

Start backend:

```bash
npm start
```

### 3. Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
npm run dev
```

## 🔐 Environment Variables

Configure the required environment variables for:

- MongoDB connection
- JWT authentication
- Email OTP service
- Backend port

Never upload your actual credentials or `.env` file to GitHub.

## 👨‍💻 Developer

**Ankit Kumar**

BCA Student | MERN Stack Developer

## 📄 License

This project is developed for learning and educational purposes.
