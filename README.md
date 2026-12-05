# AI Learning Assistant

AI Learning Assistant is a full-stack study workspace that lets users upload study materials and use AI to chat with the content, generate flashcards, and create quizzes. It includes account authentication and stores chat sessions and uploaded materials per user.

## Features

- User registration and login with JWT authentication
- Protected API routes
- PDF and text file uploads
- Automatic text extraction from PDF and `.txt` files
- AI tutor chat based on selected study material
- Adjustable explanation levels: ELI5, standard, and deep dive
- AI-generated flashcards
- AI-generated quizzes
- Saved chat sessions and uploaded materials
- Responsive React interface

## Tech Stack

### Frontend

- React 19
- Vite
- Axios
- Tailwind CSS
- Lucide React
- React Markdown
- KaTeX

### Backend

- Node.js
- Express
- MongoDB and Mongoose
- JSON Web Tokens
- bcryptjs
- Google Gemini API
- Multer
- pdf-parse

## Project Structure

```text
AI Learning Assistant/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   └── server.js
└── frontend/
    └── src/
        ├── api/
        ├── components/
        ├── context/
        └── pages/
```

## Prerequisites

- Node.js 18 or newer
- npm
- MongoDB Atlas or a local MongoDB server
- A Google Gemini API key

## Environment Variables

Create `backend/.env`:

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/ai-learning-assistant
JWT_SECRET=replace-with-a-long-random-secret
JWT_EXPIRES_IN=7d
GEMINI_API_KEY=your-gemini-api-key
CLIENT_URL=http://localhost:5173
```

Optional frontend environment file: `frontend/.env.local`

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

If `VITE_API_BASE_URL` is omitted, the frontend defaults to `http://localhost:5000/api`.

## Installation

From the project root, install both applications:

```powershell
cd backend
npm install

cd ../frontend
npm install
```

## Running the Project

Start MongoDB, then run the backend:

```powershell
cd backend
npm run dev
```

The API will be available at `http://localhost:5000`.

In a second terminal, start the frontend:

```powershell
cd frontend
npm run dev
```

Open `http://localhost:5173`.

## API Endpoints

All protected endpoints require:

```text
Authorization: Bearer <jwt-token>
```

### Authentication

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/auth/register` | Register a user |
| POST | `/api/auth/login` | Log in a user |
| GET | `/api/auth/me` | Get the authenticated user |

### Materials

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/materials` | List the user's materials |
| GET | `/api/materials/:id` | Get a material by ID |
| POST | `/api/materials/upload` | Upload PDF or text content |

### Chat

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/chat/ask` | Ask the AI tutor |
| GET | `/api/chat/session?materialId=<id>` | Get a material's chat session |

### Study Tools

| Method | Endpoint | Description |
| --- | --- | --- |
| POST | `/api/study-tools/flashcards` | Generate flashcards |
| POST | `/api/study-tools/quiz` | Generate a quiz |

### Health

| Method | Endpoint | Description |
| --- | --- | --- |
| GET | `/api/health` | Check API availability |

## Usage

1. Create an account or sign in.
2. Upload a PDF or UTF-8 text file.
3. Select the uploaded material in the sidebar.
4. Choose an explanation level.
5. Ask questions in the AI Tutor chat.
6. Generate flashcards or quizzes from the selected material.

## Supported Uploads

The current text extraction implementation supports:

- PDF files with extractable text
- UTF-8 text files

Scanned PDFs without a text layer cannot be read without adding OCR support.

## Production Build

Build the frontend:

```powershell
cd frontend
npm run build
```

The generated files are placed in `frontend/dist`.

Start the backend in production mode:

```powershell
cd backend
npm start
```

Configure `CLIENT_URL` to match the deployed frontend origin, and configure `VITE_API_BASE_URL` to point to the deployed backend API.

## Security Notes

- Use a strong, unpredictable `JWT_SECRET`.
- Never commit `.env`, `.env.local`, or API keys to Git.
- Keep MongoDB credentials restricted to the application.
- The current API uses rate limiting on chat and study-tool endpoints.
