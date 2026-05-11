# My Life Portfolio

A modern full-stack personal portfolio and life management platform built with Next.js, MongoDB, Tailwind CSS, and Cloudinary.

This project is more than a traditional portfolio website. It combines personal branding, content management, productivity tracking, finance monitoring, and life documentation into one unified system.

## Live Demo

https://my-life-portfolio.vercel.app

---

# Features

## Public Portfolio

- Modern responsive landing page
- About page with education, work experience, research interests, and career goals
- Projects showcase
- Publications page
- Achievements section
- Resume viewer and download
- Life Logs system for books, movies, courses, and personal growth tracking
- Dark / Light mode
- Smooth UI transitions and animations

---

## Admin Dashboard

Protected admin panel for managing all portfolio content dynamically.

### Content Management

- Home page editor
- About page editor
- Projects manager
- Publications manager
- Achievements manager
- Resume manager
- Life Logs manager

### Personal Productivity Tools

- Task management system
- Habit tracker
- Daily journal
- Routine planner
- Finance tracker with:
  - income/expense tracking
  - category analytics
  - monthly summaries
  - CSV export
  - KRW → BDT conversion

---

# Tech Stack

## Frontend

- Next.js 15+
- React
- TypeScript
- Tailwind CSS

## Backend

- Next.js API Routes
- MongoDB Atlas

## Authentication

- NextAuth.js
- Google OAuth

## Media Storage

- Cloudinary

## Deployment

- Vercel

---

# Folder Structure

```bash
app/
 ├── about/
 ├── achievements/
 ├── admin/
 ├── api/
 ├── life-logs/
 ├── projects/
 ├── publications/
 ├── resume/

components/
lib/
public/

Environment Variables

Create a .env.local file:
MONGODB_URI=
MONGODB_DB=

AUTH_SECRET=
AUTH_URL=

AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=

ADMIN_PASSWORD=

CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

Installation

Clone the repository:

git clone https://github.com/munsbk/-my-life-portfolio.git

Install dependencies:

npm install

Run development server:

npm run dev

Build production version:

npm run build
Deployment

This project is deployed using Vercel.

git add .
git commit -m "update"
git push

Vercel automatically redeploys after each push.

Future Improvements
Custom domain
SEO optimization
Analytics dashboard
Blog system
Markdown support
Image optimization
Admin role system
Mobile app version
Author

Mohammad Kawsar

AI
Computer Vision
Embedded Systems
Full Stack Development
License

This project is for personal portfolio and educational purposes.
