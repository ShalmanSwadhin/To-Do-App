# To-Do App

A basic MERN stack to-do application with local JSON file as database.

## Features

- Add new to-dos
- Mark to-dos as completed
- Delete to-dos
- Persistent storage using local JSON file

## Project Structure

```
todo-app/
├── backend/
│   ├── controllers/
│   │   └── todoController.js
│   ├── models/
│   │   └── Todo.js
│   ├── routes/
│   │   └── todos.js
│   ├── data/
│   │   └── todos.json
│   ├── server.js
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── App.tsx
│   │   ├── App.css
│   │   └── main.tsx
│   └── package.json
└── package.json
```

## Installation

1. Clone or download the project
2. Install dependencies for backend and frontend:

```bash
npm run install-server
npm run install-client
```

Or install all at once:

```bash
npm install
cd backend && npm install
cd ../frontend && npm install
```

## Running the Application

To run both backend and frontend concurrently:

```bash
npm start
```

Or run them separately:

Backend:
```bash
cd backend && npm start
```

Frontend:
```bash
cd frontend && npm run dev
```

The app will be available at:
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000

## API Endpoints

- GET /api/todos - Get all todos
- POST /api/todos - Create a new todo
- PUT /api/todos/:id - Update a todo
- DELETE /api/todos/:id - Delete a todo

## Switching to MongoDB

To switch to MongoDB:

1. Install mongoose in backend:
```bash
cd backend && npm install mongoose
```

2. Update the Todo model to use MongoDB instead of JSON file.

3. Update the server.js to connect to MongoDB.

4. Ensure MongoDB is running locally or use a cloud service.

## Technologies Used

- Backend: Node.js, Express.js
- Frontend: React, TypeScript, Vite
- Database: Local JSON file (easily switchable to MongoDB)