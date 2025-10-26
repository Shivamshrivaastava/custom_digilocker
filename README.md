# 📦 DigiLocker – Full-Stack Authentication App

## 🚀 Overview
DigiLocker is a full-stack authentication and file-storage app built using the MERN stack.  
It provides:
- Email + Password Login  
- OTP Login via Email  
- Secure Password Reset via Email Link  
- Personal File Locker (upload, download, delete)  
- Modern professional UI with Tailwind, Framer Motion, and Lucide Icons  

## 🧩 Tech Stack

| Layer | Tech |
|--------|------|
| Frontend | React + Vite + TailwindCSS + Framer Motion + Lucide Icons |
| Backend | Node.js + Express.js + Mongoose |
| Database | MongoDB |
| Email Service | Nodemailer + Gmail SMTP |
| Auth | JWT (Access Token via Cookies) |

## ⚙️ Setup Instructions

### 1️⃣ Backend `.env`
```
PORT=4000
MONGO_URI=mongodb://localhost:27017/auth_digilocker
JWT_SECRET=super_secret_key
JWT_EXPIRES=7d
CLIENT_URL=http://localhost:5173

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_SECURE=false
SMTP_USER=yourgmail@gmail.com
SMTP_PASS=your_16char_app_password_without_spaces
EMAIL_FROM="Digilocker <yourgmail@gmail.com>"
```

### 2️⃣ Frontend `.env`
```
VITE_API_URL=http://localhost:4000
```

### 🧠 Run the project

#### Backend
```bash
cd server
npm install
npm run dev
```

#### Frontend
```bash
cd client
npm install
npm run dev
```

Frontend: http://localhost:5173  
Backend: http://localhost:4000

## 💎 Folder Structure
```
DigiLocker/
├── client/
│   ├── src/
│   ├── package.json
│   └── tailwind.config.js
│
├── server/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── middleware/
│   ├── server.js
│   └── package.json
│
└── README.md
```

## 🔐 Features
✅ Register new user  
✅ Login using email/password or OTP  
✅ Forgot Password (Email Link)  
✅ Reset Password via Secure Token  
✅ Upload, Download, Delete Files  
✅ Modern Responsive UI

## 👨‍💻 Author
**Shivam Shrivastava**  
📧 shivamshrivaastava@gmail.com  
💼 Full-Stack Developer | Masai School Graduate

## 🧾 License
MIT License © 2025 Shivam Shrivastava
