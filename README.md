# Task Management Web Application

A full-stack task management application built with Next.js 14, MongoDB, and NextAuth.js.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Database**: MongoDB with Mongoose
- **Authentication**: NextAuth.js (Credentials Provider)
- **Styling**: Tailwind CSS
- **Language**: TypeScript

## Features

- **Authentication**: Secure Login and Registration (Email/Password).
- **Task Management**: Create, Read, Update, Delete tasks.
- **Filtering**: Filter tasks by status (Pending, In Progress, Completed).
- **Responsive UI**: Optimized for mobile and desktop.
- **Security**: Protected routes and API endpoints.

## Local Setup

1. **Clone the repository** (if applicable)

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the root directory:
   ```env
   MONGO_URI=mongodb://localhost:27017/task-manager
   NEXTAUTH_SECRET=your-secret-key
   NEXTAUTH_URL=http://localhost:3000
   ```

4. **Run the development server**:
   ```bash
   npm run dev
   ```

5. **Open http://localhost:3000** to view the application.

## Deployment

This app is ready for deployment on Vercel.
- Ensure you set the Environment Variables in Vercel.
- Whitelist Vercel IP in MongoDB Atlas if using a cloud database.

## API Documentation

- `POST /api/register`: Register a new user.
- `GET /api/tasks`: Fetch all tasks for the logged-in user.
- `POST /api/tasks`: Create a new task.
- `PUT /api/tasks/[id]`: Update a task.
- `DELETE /api/tasks/[id]`: Delete a task.
