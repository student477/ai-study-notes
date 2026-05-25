# AI-Powered Study Notes Generator

An intelligent web application that helps students create study summaries and quizzes from their notes using AI (OpenAI GPT-3.5).

## 🌟 Features

- **User Authentication**: Secure JWT-based authentication with registration and login
- **Note Management**: Create, read, update, and delete study notes
- **AI-Powered Summaries**: Automatically generate concise summaries of study materials
- **Smart Quiz Generation**: Create multiple-choice quizzes from your notes
- **Responsive Dashboard**: User-friendly interface for managing all your notes
- **Subject Categorization**: Organize notes by subject and tags
- **Beautiful UI**: Modern, gradient-based responsive design

## 🛠️ Tech Stack

### Backend
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **JWT** - Authentication
- **OpenAI API** - AI capabilities
- **Bcryptjs** - Password hashing

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **CSS3** - Styling and animations

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- Node.js (v14 or higher)
- npm or yarn
- MongoDB (local or MongoDB Atlas account)
- OpenAI API key

## ⚙️ Installation

### 1. Clone the repository

```bash
git clone https://github.com/student477/ai-study-notes.git
cd ai-study-notes
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster0.mongodb.net/ai-study-notes
JWT_SECRET=your_jwt_secret_key_here
OPENAI_API_KEY=your_openai_api_key_here
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

Create a `.env` file in the frontend directory:

```env
REACT_APP_API_URL=http://localhost:5000/api
```

## 🚀 Running the Application

### Start Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:5000`

### Start Frontend Development Server

In a new terminal:

```bash
cd frontend
npm start
```

The frontend will open at `http://localhost:3000`

## 📚 API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile
- `POST /api/auth/logout` - Logout user

### Notes
- `POST /api/notes` - Create a new note
- `GET /api/notes` - Get all user notes
- `GET /api/notes/:id` - Get a specific note
- `PUT /api/notes/:id` - Update a note
- `DELETE /api/notes/:id` - Delete a note

### AI Features
- `POST /api/ai/summarize` - Generate a summary from content
- `POST /api/ai/generate-quiz` - Generate a quiz from content
- `POST /api/ai/process-note/:noteId` - Process a note with AI (summary + quiz)

## 📖 Usage

1. **Register/Login**: Create an account or log in with existing credentials
2. **Create Notes**: Click "Create New Note" and paste your study material
3. **Process with AI**: Select a note and click "Process with AI" to generate:
   - Concise summary of the content
   - Multiple-choice quiz questions
4. **Review & Learn**: Use the dashboard to review summaries and test yourself with quizzes

## 🔐 Security Features

- Password hashing with bcryptjs
- JWT authentication for protected routes
- Secure token storage in localStorage
- CORS configuration for API security
- Environment variables for sensitive data

## 📁 Project Structure

```
ai-study-notes/
├── backend/
│   ├── src/
│   │   ├── models/
│   │   │   ├── User.js
│   │   │   └── Note.js
│   │   ├── routes/
│   │   │   ├── authRoutes.js
│   │   │   ├── notesRoutes.js
│   │   │   └── aiRoutes.js
│   │   ├── controllers/
│   │   │   ├── authController.js
│   │   │   ├── notesController.js
│   │   │   └── aiController.js
│   │   ├── middleware/
│   │   │   └── auth.js
│   │   └── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── LoginPage.js
│   │   │   ├── RegisterPage.js
│   │   │   ├── Dashboard.js
│   │   │   ├── CreateNote.js
│   │   │   └── NoteDetail.js
│   │   ├── components/
│   │   │   └── Navbar.js
│   │   ├── services/
│   │   │   └── api.js
│   │   ├── styles/
│   │   │   ├── globals.css
│   │   │   ├── auth.css
│   │   │   ├── dashboard.css
│   │   │   ├── create-note.css
│   │   │   ├── note-detail.css
│   │   │   └── navbar.css
│   │   ├── App.js
│   │   └── index.js
│   ├── public/
│   │   └── index.html
│   ├── package.json
│   └── .env.example
└── README.md
```

## 🚀 Deployment

### Deploy Backend (Heroku/Railway)

1. Create account on Heroku or Railway
2. Connect your GitHub repository
3. Set environment variables in deployment platform
4. Deploy

### Deploy Frontend (Vercel/Netlify)

1. Create account on Vercel or Netlify
2. Connect your GitHub repository
3. Set `REACT_APP_API_URL` to your deployed backend URL
4. Deploy

## 📝 Environment Variables

### Backend (.env)
```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
OPENAI_API_KEY=your_openai_api_key
NODE_ENV=development
FRONTEND_URL=http://localhost:3000
```

### Frontend (.env)
```
REACT_APP_API_URL=http://localhost:5000/api
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙋 Support

If you have any questions or issues, please open an issue on the GitHub repository.

## 👨‍💻 Author

Created by student477

## 🔗 Links

- GitHub: [github.com/student477/ai-study-notes](https://github.com/student477/ai-study-notes)
- API Documentation: See API Endpoints section above

---

**Happy Learning! 📚✨**
