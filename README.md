# Final MERN ePortfolio Deployment

## Purpose

This project is the final deployed version of my React ePortfolio. It connects a polished React/Vite frontend to a Node.js and Express backend, uses MongoDB with Mongoose for dynamic project data, and is prepared for deployment to Render.

## Technologies Used

- React
- Vite
- Node.js
- Express.js
- MongoDB Atlas
- Mongoose
- CORS
- Multer
- Express Validator
- dotenv
- Render deployment

## Main Features

- Responsive React ePortfolio with sections for About, Skills, Projects, Resume, and Contact
- Express backend with REST API endpoints
- MongoDB/Mongoose project collection
- CRUD routes for project data
- Contact form submission route with validation and sanitization
- Static asset serving for images and uploads
- Production setup where Express serves the built React app from the `dist` folder

## Local Installation

Install dependencies:

```bash
npm install
```

Seed MongoDB with project entries from `data/projects.json`:

```bash
npm run seed
```

Start the Express backend:

```bash
node server.js
```

In another terminal, start the React development server:

```bash
npm run dev
```

The React app usually runs at `http://localhost:5173` and the Express backend runs at `http://localhost:3000`.

## Production Build

Build the React frontend:

```bash
npm run build
```

Then start the Express server:

```bash
npm start
```

After the build, Express serves the React app from the `dist` folder.

## API Routes

- `GET /api` confirms that the backend API is running.
- `GET /api/health` returns server and MongoDB connection status.
- `GET /api/projects` returns all projects from MongoDB.
- `GET /api/projects/:id` returns one project by MongoDB document ID.
- `POST /api/projects` creates a new project.
- `PUT /api/projects/:id` updates an existing project.
- `DELETE /api/projects/:id` deletes an existing project.
- `POST /api/contact` accepts and validates contact form submissions.
- `POST /api/upload` accepts one uploaded file using Multer.

Example `POST /api/projects` body:

```json
{
  "title": "Sample Project",
  "category": "Web Development",
  "tools": ["React", "Node.js", "MongoDB"],
  "description": "A short project description.",
  "image": "/images/projects/project1.svg"
}
```

## Frontend and Backend Integration

In development, Vite proxies `/api`, `/images`, and `/public` requests to the Express server at `http://localhost:3000`.

In production, Express serves both the API and the built React app from the same Render service. This means the React app can call `/api/projects` and `/api/contact` without hardcoding `localhost`.


