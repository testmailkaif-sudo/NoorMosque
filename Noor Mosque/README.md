# Noor Mosque Membership Website

A web application for mosque membership management with fancy mosque designs.

## Features

- **Login Page**: Separate login for Admin and Members.
- **Admin Features**:
  - View all members
  - Add new members
  - Delete members
  - Modify payment QR code
- **Member Features**:
  - Access to Membership page with "Become a member and build your Hereafter" button
  - Membership form: Amount and Months
  - Payment page with QR code display and proof upload
  - Payment history: All history or custom date range
- **Design**: Bootstrap styling with mosque images from web.

## Tech Stack

- Backend: Node.js, Express, MongoDB, Mongoose
- Frontend: EJS, Bootstrap, Flatpickr for dates
- Authentication: JWT

## Setup Instructions

1. **Install Dependencies**:
   - Node.js (https://nodejs.org/)
   - MongoDB (https://www.mongodb.com/)

2. **Clone or Download** the project.

3. **Install Packages**:
   ```
   npm install
   ```

4. **Start MongoDB**:
   ```
   mongod
   ```

5. **Run the Application**:
   ```
   npm start
   ```

6. **Access**:
   - Open http://localhost:3000 in your browser.
   - Admin Login: Username: `admin`, Password: `admin123`
   - For Members: Admin can add members via dashboard.

## Usage

- Login as Admin or Member.
- Admins manage members and upload QR codes.
- Members can register for membership and view history.

## Images

Mosque images sourced from Unsplash for aesthetic appeal.