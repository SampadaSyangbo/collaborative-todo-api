# Collaborative To-Do List REST API
A shared to-do list backend built with Node.js, Express 5, MongoDB and Mongoose.

## Requirements
- Node.js 20 or newer (tested on 22)
- MongoDB Community Server (tested on 8.0) or a MongoDB Atlas account
- Postman

Packages (installed by npm): express, mongoose, dotenv.

## Setup
```bash
cd backend            # skip if you cloned the repo and are already in it
npm install
cp .env.example .env  # Windows Command Prompt: copy .env.example .env
```

| Variable | Meaning |
|---|---|
| PORT | Server port (default 3000) |
| MONGODB_URI | MongoDB connection string |

**Local MongoDB:** install it, start the MongoDB service (Windows: Services > MongoDB), and keep the default URI.

**Atlas:** create a free cluster, add a database user, add your IP under Network Access, copy the driver connection string and put it in `.env` with `/todo_app` before the `?`:
```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster-address>/todo_app?retryWrites=true&w=majority
```
Never commit `.env`.

## Run
```bash
npm start
```
You should see `MongoDB connected: ...` and `Server running on http://localhost:3000`.

## Endpoints
| Method | URL | Success | Errors |
|---|---|---|---|
| POST | /api/tasks | 201 task | 400 |
| GET | /api/tasks (optional ?completed=true or false) | 200 array | 400 |
| GET | /api/tasks/:id | 200 task | 400, 404 |
| PATCH | /api/tasks/:id | 200 task | 400, 404 |
| DELETE | /api/tasks/:id | 204, no body | 400, 404 |

Fields: `title` (required, max 100), `description`, `isCompleted` (boolean), `dueDate` (date string or null).
Unexpected errors return 500; an unreachable database returns 503. Errors look like `{"error":"Title is required"}`.

## Postman
1. Open Postman, click **Import**, choose `postman/todo-api.postman_collection.json`.
2. Start the server.
3. Send requests in order (01 to 11), or use **Run collection**. Request 01 saves `taskId` for the others.

| Request | Expected |
|---|---|
| 01 Create | 201, new task with id |
| 02 Get all | 200, array |
| 03 Get one | 200, task |
| 04 Update | 200, isCompleted true |
| 05 Completed only | 200, completed tasks |
| 06 Missing title | 400, Title is required |
| 07 Wrong type | 400, isCompleted must be true or false |
| 08 Bad JSON | 400, Invalid JSON in request body |
| 09 Bad ID | 400, Invalid task ID format |
| 10 Delete | 204 |
| 11 Get deleted | 404, Task not found |

## Automated test
With local MongoDB running: `npm test`. It uses the database `todo_app_test` and **deletes it**. If you set TEST_MONGODB_URI, never point it at real data.
