# AI Study Notes Generator - Development Setup

This is the root directory of the AI-Powered Study Notes Generator project.

## Quick Start

### Install all dependencies:
```bash
npm run install-all
```

### Run both backend and frontend:
```bash
npm run dev
```

### Or run them separately:

**Terminal 1 - Backend:**
```bash
npm run backend
```

**Terminal 2 - Frontend:**
```bash
npm run frontend
```

## Setup .env Files

1. **Backend** - Create `backend/.env`:
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/ai-study-notes
JWT_SECRET=your_jwt_secret_key_here
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

2. **Frontend** - Create `frontend/.env`:
```
REACT_APP_API_URL=http://localhost:5000/api
```

## Directory Structure

- `/backend` - Express.js REST API
- `/frontend` - React.js web application
- `README.md` - Full project documentation

See `README.md` for detailed information about the project.
