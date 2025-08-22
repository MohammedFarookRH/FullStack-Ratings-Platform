# Fullstack Ratings App - skeleton

This repository contains a minimal but functional scaffold for a Ratings platform using:
- Frontend: React + TypeScript (Vite)
- Backend: Express.js (Node)
- Database: MySQL

Key features included:
- User roles: admin, user, store_owner
- JWT authentication (login/signup)
- Admin endpoints: stats, create user, list users & stores with filters & sorting
- Users: signup, login, view stores, submit/edit rating (1-5)
- Store owner: view ratings for stores they own, average rating
- Server-side and client-side validations for Name, Email, Password, Address
- CSS animations and "massive" visual effects in the home page

## How to run (step-by-step)

### 1) Setup MySQL
- Install MySQL community server and create a user with privileges.
- Create a database or let the backend create it. Recommended name: ratings_db
- Example (in mysql client):
  ```sql
  CREATE DATABASE ratings_db;
  CREATE USER 'ratings_user'@'localhost' IDENTIFIED BY 'ratings_pass';
  GRANT ALL PRIVILEGES ON ratings_db.* TO 'ratings_user'@'localhost';
  FLUSH PRIVILEGES;
  ```
- Or just use your 'root' user and password for development.

### 2) Backend
- open a terminal, `cd backend`
- copy `.env.example` to `.env` and set DB_HOST, DB_USER, DB_PASSWORD, DB_NAME and JWT_SECRET
- install: `npm install`
- start: `npm run dev` (or `npm start`)

The first run will attempt to create tables using `models.sql` (best-effort). If that fails, run the SQL manually:
```bash
mysql -u root -p < backend/models.sql
```

### 3) Frontend
- open a terminal, `cd frontend`
- install: `npm install`
- start: `npm run dev`
- open the app at the URL printed by Vite (usually http://localhost:5173)

## Notes & next steps
- This scaffold prioritizes clarity and separation of components (each page/component has its own file).
- Animations are CSS-based for portability; you can replace with Lottie or Framer Motion for richer animations.
- For production, add HTTPS, secure cookie storage, refresh tokens, input sanitization, rate-limiting & logging.
- Database relationship constraints are included; consider using an ORM for more safety (Sequelize/TypeORM).
