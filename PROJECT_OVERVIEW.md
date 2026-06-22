# Project Overview: BUIMB Event Agency Backend

## Purpose

The BUIMB Event Agency backend supports a wedding and events landing page with contact capture and user authentication. It is designed to work alongside the frontend pages built with EJS templates and Tailwind-inspired styling.

## Architecture

- `Express` serves as the web server and router.
- `EJS` is used for server-side rendered pages.
- `Mongoose` models store contact submissions and user accounts in MongoDB.
- `Nodemailer` sends email notifications when a new contact form is submitted.
- `bcryptjs` hashes user passwords before storing them.

## Main Components

### Server

- `backend/server.js`
  - Configures Express middleware
  - Connects to MongoDB
  - Defines Mongoose schemas for contacts and users
  - Creates page routes and REST endpoints
  - Starts the server on `PORT 3000`

### Views

- `backend/views/home.ejs`
  - Landing page for the agency
  - Contains UI sections for services, portfolio, team, testimonials, and contact form
- `backend/views/auth.ejs`
  - Login and signup page with animated form panels

### Static assets

- `backend/public/` serves images and other static files used by the frontend templates.

## Data Flow

1. User visits `GET /` or `GET /auth`.
2. User submits the contact form to `POST /api/contact`.
3. Server saves the inquiry to MongoDB and sends an email notification.
4. User signup data is posted to `POST /signup`.
5. User login data is posted to `POST /login`.
6. Admin can retrieve contact messages via `GET /api/messages` and delete them with `DELETE /api/messages/:id`.

## Current Limitations

- Sensitive credentials are currently hard-coded in `backend/server.js`.
- No persistent login session or JWT support.
- No input validation or rate limiting.
- No dedicated frontend admin dashboard.
- Email support depends on Gmail credentials configured in source code.

## Recommended Next Steps

- Refactor configuration to use environment variables.
- Add secure authentication with sessions or JWT.
- Implement validation and error handling for all user inputs.
- Add a proper admin panel and protect admin routes.
- Separate frontend and backend concerns for cleaner maintenance.
