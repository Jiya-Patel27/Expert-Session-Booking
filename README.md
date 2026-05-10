# Real-Time Expert Session Booking System

A full-stack real-time expert session booking platform built using **React.js**, **Node.js**, **Express.js**, **MongoDB**, and **Socket.io**.

This project was developed as part of the assignment requirement to build a production-style booking system with real-time slot synchronization, pagination, filtering, booking management, and proper backend architecture.

---

# 🧱 Tech Stack

## Frontend
- React.js
- Vite
- React Router
- Socket.io Client

## Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- Socket.io
- JWT Authentication
- Joi Validation

## Testing & Utilities
- Jest
- Supertest
- MongoDB Memory Server
- Pino Logger
- Swagger/OpenAPI

---

# 📁 Project Structure

```text
root/
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── .env.example
│   ├── package.json
│   └── vite.config.js
│
├── backend/
│   ├── docs/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   ├── sockets/
│   │   ├── scripts/
│   │   ├── utils/
│   │   ├── app.js
│   │   └── server.js
│   ├── tests/
│   ├── .env.example
│   └── package.json
│
└── README.md
```

---

# 🖥 Frontend Features Overview

## Expert Listing Page
- Search experts by name
- Filter experts by category
- Pagination support
- Responsive card layout
- Loading and error states

## Expert Details Page
- Expert profile details
- Date-grouped slot availability
- Real-time slot synchronization

## Booking Page
- Validated booking form
- Disabled booked slots
- Success/error handling

## My Bookings Page
- Fetch bookings by email
- Booking status tracking

---

# 🔄 Frontend Architecture

## Folder Structure

```text
frontend/src/
├── components/
├── hooks/
├── pages/
├── services/
├── utils/
├── App.jsx
└── main.jsx
```

## Architecture Highlights
- Feature-first structure
- Reusable UI components
- Service layer for APIs and sockets
- Custom hooks for data/state management
- Utility modules for validation and date handling

---

# 🔌 Backend Architecture

## Folder Structure

```text
backend/src/
├── config/
├── controllers/
├── middlewares/
├── models/
├── routes/
├── services/
├── sockets/
├── scripts/
├── utils/
├── app.js
└── server.js
```

## Backend Highlights
- RESTful API architecture
- JWT authentication
- Role-based authorization
- Joi validation middleware
- Socket.io integration
- Centralized error handling
- Logging and monitoring
- Swagger API documentation

---

# 🔐 Authentication & Authorization

Implemented:
- User registration
- User login
- JWT token generation
- Protected admin routes
- Role-based access control

Admin-only:
- `PATCH /api/bookings/:id/status`

---

# 📡 Real-Time Communication

Socket.io is used for:
- Live slot updates
- Broadcasting booking events
- Preventing stale slot visibility

### Socket Events

#### Client Emits
```js
joinExpertRoom
leaveExpertRoom
```

#### Server Emits
```js
slotBooked
slotsUpdated
```

---

# 🧪 Testing

Implemented:
- Unit Tests
- Integration Tests
- Transaction-safe booking tests

Tools used:
- Jest
- Supertest
- MongoDB Memory Server

Run tests:

```bash
npm test
```

---

# 📘 API Documentation

Swagger documentation available at:

```bash
/api/docs
```

---

# ⚙️ Environment Variables

## Frontend `.env`

```env
VITE_API_BASE_URL=http://localhost:5000
VITE_SOCKET_URL=http://localhost:5000
```

## Backend `.env`

```env
NODE_ENV=development
PORT=5000
MONGO_URI=mongodb://localhost:27017/session-booking
JWT_SECRET=change-this-secret
JWT_EXPIRES_IN=1d
CORS_ORIGIN=http://localhost:5173
LOG_LEVEL=info
```

---

# ▶️ Installation & Setup

# 1️⃣ Clone Repository

```bash
git clone <repository-url>
cd <project-folder>
```

---

# 2️⃣ Backend Setup

```bash
cd backend
npm install
copy .env.example .env
npm run seed
npm run dev
```

Backend runs on:

```bash
http://localhost:5000
```

---

# 3️⃣ Frontend Setup

Open another terminal:

```bash
cd frontend
npm install
copy .env.example .env
npm run dev
```

Frontend runs on:

```bash
http://localhost:5173
```

---

# 📱 Responsive Design & Accessibility

Implemented:
- Mobile-first responsive layouts
- Keyboard accessible controls
- Semantic HTML structure
- Form labels and validation accessibility
- ARIA live regions
- Focus states for navigation

---

# 🚀 Production Considerations

Implemented:
- Environment-based configuration
- Secure CORS setup
- Helmet security middleware
- Logging with Pino
- Health monitoring endpoints
- Scalable folder structure

---

# 📌 Key Highlights

✅ Real-time slot synchronization  
✅ Double-booking prevention  
✅ Proper backend architecture  
✅ Validation and error handling  
✅ Responsive UI  
✅ Authentication & authorization  
✅ REST API documentation  
✅ Socket.io integration  
✅ Production-style folder structure  
✅ Unit & integration testing  

---

# 🎥 Submission Contents

- GitHub Repository
- Full Source Code (Frontend + Backend)
- README Documentation

---

