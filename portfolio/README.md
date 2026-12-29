# Portfolio (React + Tailwind + Node/Express + MongoDB)

## Run it
Terminal 1 (API):
    cd server && cp .env.example .env && npm install && npm run seed && npm run dev
Terminal 2 (website):
    cd client && npm install && npm run dev
Open http://localhost:5173

## Make it yours
Edit client/src/data.js (name, about, skills, projects, experience, links).
Run "npm run seed" in /server again to push project changes to MongoDB.
Put your resume at client/public/resume.pdf.

## What the backend does
- GET  /api/projects  returns projects from MongoDB (the site falls back to data.js if the API is off)
- POST /api/contact   saves contact-form messages to the "messages" collection
