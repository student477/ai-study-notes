import axios from 'axios';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authService = {
  register: (data) => api.post('/auth/register', data),
  login: (data) => api.post('/auth/login', data),
  getProfile: () => api.get('/auth/profile'),
  logout: () => api.post('/auth/logout'),
};

export const notesService = {
  createNote: (data) => api.post('/notes', data),
  getNotes: () => api.get('/notes'),
  getNoteById: (id) => api.get(`/notes/${id}`),
  updateNote: (id, data) => api.put(`/notes/${id}`, data),
  deleteNote: (id) => api.delete(`/notes/${id}`),
};

export const aiService = {
  summarizeNotes: (content) => api.post('/ai/summarize', { content }),
  generateQuiz: (content, difficulty = 'medium') =>
    api.post('/ai/generate-quiz', { content, difficulty }),
  processNote: (noteId) => api.post(`/ai/process-note/${noteId}`),
};

export default api;
