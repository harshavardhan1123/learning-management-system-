# Learnify – EdTech Platform

A full-stack Learning Management System (LMS) built with React (frontend) and Node.js/Express (backend), with MongoDB as the database.

---

## 📁 Project Structure

```
learnify/
├── backend/          # Express + Node.js API server
│   ├── config/
│   ├── controllers/
│   ├── middlewares/
│   ├── models/
│   ├── routes/
│   ├── utils/
│   ├── mail/
│   ├── temp/         # Temporary file uploads
│   ├── index.js      # Entry point
│   ├── .env          # Backend environment variables
│   └── package.json
│
├── frontend/         # React (CRA) client application
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── slices/
│   │   ├── reducer/
│   │   ├── utils/
│   │   ├── data/
│   │   ├── assets/
│   │   ├── App.jsx
│   │   └── index.js
│   ├── .env          # Frontend environment variables
│   ├── tailwind.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js v18+
- MongoDB (local or Atlas)
- npm v9+

---

### Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the `backend/` directory (see `.env.example`):

```env
PORT=4001
MONGODB_URL=mongodb://localhost:27017/edustream
FRONTEND_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret
CLOUD_NAME=your_cloudinary_name
API_KEY=your_cloudinary_key
API_SECRET=your_cloudinary_secret
MAIL_USER=your_email
MAIL_PASS=your_email_password
RAZORPAY_KEY=your_razorpay_key
RAZORPAY_SECRET=your_razorpay_secret
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
ADMIN_EMAIL=admin@learnify.com
ADMIN_PASS=admin123
```

Start the backend:

```bash
# Development (with hot-reload via nodemon)
npm run dev

# Production
npm start
```

The API server runs at: **http://localhost:4001**

---

### Frontend Setup

```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend/` directory (see `.env.example`):

```env
REACT_APP_BASE_URL=http://localhost:4001/api/v1
REACT_APP_RAZORPAY_KEY=your_razorpay_key
REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id
```

Start the frontend:

```bash
# Development
npm run dev
# or
npm start

# Production build
npm run build
```

The React app runs at: **http://localhost:3000**

---

## 🛠 Tech Stack

| Layer     | Technology                                      |
|-----------|-------------------------------------------------|
| Frontend  | React 19, Redux Toolkit, React Router v7, Tailwind CSS |
| Backend   | Node.js, Express 5, MongoDB, Mongoose           |
| Auth      | JWT, Google OAuth 2.0                           |
| Storage   | Cloudinary                                      |
| Payments  | Razorpay                                        |
| Email     | Nodemailer / Brevo SMTP                         |

---

## 📜 Available Scripts

### Backend (`/backend`)

| Command         | Description                          |
|-----------------|--------------------------------------|
| `npm run dev`   | Start with nodemon (hot-reload)      |
| `npm start`     | Start in production mode             |

### Frontend (`/frontend`)

| Command           | Description                          |
|-------------------|--------------------------------------|
| `npm run dev`     | Start development server (port 3000) |
| `npm start`       | Start development server (port 3000) |
| `npm run build`   | Create optimized production build    |
| `npm test`        | Run test suite                       |
