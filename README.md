# Auditoria – Auditorium Booking System

**Developed by:** Siri Podichetti  
**Project Type:** Academic Web Application  
**Institution:** BVRIT Narsapur 

---

## 📌 Project Overview

**Auditoria** is a web-based Auditorium Booking System designed for BVRIT Narsapur.  
It enables college clubs to request auditorium bookings online and allows administrators to review, approve, or reject those requests efficiently.

This system eliminates manual booking, reduces conflicts, and improves transparency.

---

## 🎯 Objectives

- Digitize the auditorium booking process
- Minimize scheduling conflicts
- Reduce paperwork and manual effort
- Provide role-based access control
- Improve booking transparency

---

## 👥 User Roles

### Club
- Register and log in
- Request auditorium bookings
- View booking status

### Admin
- Secure login
- View all booking requests
- Approve or reject bookings
- Manage auditorium usage

---

## ✨ Key Features
- Firebase Authentication
- Role-based protected routes
- Online booking request system
- Admin approval workflow
- Real-time booking status updates

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- React Router DOM
- CSS

### Backend / Services
- Firebase Authentication
- Firebase Firestore

### Development Tools
- Node.js
- npm
- Git & GitHub
- Visual Studio Code

---

## 📂 Project Structure

## Project Structure

```text
auditoria-booking-system/
│
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── contexts/
│   ├── pages/
│   ├── App.jsx
│   ├── main.jsx
│   ├── firebase.js
│   └── index.css
│
├── .env.example
├── index.html
├── package.json
├── vite.config.js
└── README.md


```
---

## 🔐Environment Variables

This project uses Firebase.  
Create a `.env` file in the root directory and add the following variables:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id


```
---

## ▶️How to Run the Project Locally

### Prerequisites
- Node.js (v18 or later)
- npm

### Steps

1. Clone the repository:
   ```bash
   git clone https://github.com/siripodichetti/auditoria-booking-system.git

2. Navigate to the project folder:
    ```bash
   cd auditoria-booking-system

3. Install dependencies:
   ```bash
   npm install

4. Start the development server:
   ```bash
   npm run dev

5. Open the browser and visit:
    ```bash
    http://localhost:5173


---

## 🔮 Future Enhancements
- Email notifications for booking status
- Multiple auditorium support
- Calendar-based booking view
- Admin analytics dashboard
