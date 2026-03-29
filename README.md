# ✈️ Book My Flight

A full-stack flight booking system built using **Spring Boot**, **React
(Vite)**, and **MySQL**.

------------------------------------------------------------------------

## 📸 Screenshots

### 🏠 Home Page

![Home Page](./images/home.png)

### 🛠️ Admin Panel

![Admin Panel](./images/admin-panel.png)

------------------------------------------------------------------------

## 🚀 Features

-   Browse active flight deals
-   Book flights using phone number (no login required)
-   Admin panel to manage deals and view bookings
-   Automatic deal expiry using scheduler
-   Clean architecture with industry design patterns

------------------------------------------------------------------------

## 🧱 Tech Stack

**Backend** - Java 17 - Spring Boot - Spring Data JPA - MySQL

**Frontend** - React.js (Vite) - Axios

------------------------------------------------------------------------

## 📁 Project Structure

    bookmyflight/
    ├── backend/      # Spring Boot API
    ├── frontend/     # React app
    ├── images/       # Screenshots

------------------------------------------------------------------------

## ⚙️ Setup Instructions

### 1. Clone Repository

``` bash
git clone https://github.com/ayushman-77/bookmyflight.git
cd bookmyflight
```

### 2. Setup MySQL

``` sql
CREATE DATABASE bookmyflight;
```

------------------------------------------------------------------------

## ▶️ Run Backend

``` bash
cd backend
mvn spring-boot:run
```

Runs on: http://localhost:8080

------------------------------------------------------------------------

## 🌐 Run Frontend

``` bash
cd frontend
npm install
npm run dev
```

Runs on: http://localhost:5173

------------------------------------------------------------------------

## 📡 API Overview

### Public APIs

-   GET `/api/deals`
-   POST `/api/bookings`
-   GET `/api/bookings/phone/{phone}`

### Admin APIs

-   CRUD `/api/admin/deals`
-   GET `/api/admin/bookings`

------------------------------------------------------------------------

## 🧠 Design Patterns Used

-   MVC Architecture
-   Repository Pattern
-   DTO Pattern
-   Strategy Pattern
-   Dependency Injection
-   Scheduler Pattern

------------------------------------------------------------------------

## ✅ Highlights

-   Clean modular codebase
-   Scalable backend design
-   Real-world booking flow
-   No authentication complexity

------------------------------------------------------------------------

## 📌 Future Improvements

-   Add authentication (JWT)
-   Payment integration
-   Email/SMS notifications
-   Deployment (AWS/Docker)

------------------------------------------------------------------------