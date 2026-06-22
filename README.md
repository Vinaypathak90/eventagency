# BUIMB Event Agency Backend

This repository contains the backend for the BUIMB event agency website. It is built with Node.js, Express, EJS, and MongoDB, and provides user authentication, a contact submission flow, and an admin message interface.

## Project Overview

- **Frontend views:** `backend/views/home.ejs`, `backend/views/auth.ejs`
- **Server entry point:** `backend/server.js`
- **Database:** MongoDB via Mongoose
- **Email:** Nodemailer with Gmail
- **Authentication:** Signup/login with bcrypt password hashing
- **Static assets:** served from `backend/public`

## Features

- Landing page with event portfolio, services, and contact call-to-action
- Contact form saving submissions to MongoDB
- Email notification for new inquiries
- User signup and login endpoints
- Admin endpoints to list and delete contact messages

## Requirements

- Node.js 18+ (recommended)
- npm
- MongoDB Atlas or MongoDB connection URI
- Gmail account with app password if email notifications are used

## Install

```bash
cd "backend"
npm install
```

## Environment Configuration

The project currently includes hard-coded credentials in `backend/server.js`. For production and safer development, move sensitive values into a `.env` file.

Create a `.env` file in `backend/` with these variables:

```env
MONGO_URI=your-mongodb-connection-string
EMAIL_USER=your-gmail-address
EMAIL_PASS=your-gmail-app-password
PORT=3000
```

Then update `server.js` to use `process.env.MONGO_URI`, `process.env.EMAIL_USER`, and `process.env.EMAIL_PASS`.

## Run the App

```bash
cd "backend"
node server.js
```

Open the app in your browser:

- `http://localhost:3000`

## API Endpoints

- `GET /` - Home page
- `GET /auth` - Login / Signup page
- `POST /api/contact` - Submit a contact inquiry
- `POST /signup` - Register a new user
- `POST /login` - Log in an existing user
- `GET /api/messages` - Retrieve all contact messages
- `DELETE /api/messages/:id` - Delete a contact message by ID

## Folder Structure

```
backend/
  ├─ public/          # Static files and images
  ├─ views/           # EJS templates
  ├─ server.js        # Express application, routes, models, mailer
  └─ package.json     # Node dependencies
```

## Notes and Improvements

- Move credentials into `.env` and never commit them.
- Add proper session management or JWT authentication for login.
- Add server-side validation for input fields.
- Add a dedicated admin interface and secure admin access.
- Add tests for API routes and form handling.

## License

This project is provided as-is. Update the license section as needed.
