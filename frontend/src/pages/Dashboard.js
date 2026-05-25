import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { notesService, aiService } from '../services/api';
import '../styles/dashboard.css';

function Dashboard() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    fetchNotes();
  }, []);

  const fetchNotes = async () => {
    try {
      setLoading(true);
      const response = await notesService.getNotes();
      setNotes(response.data.notes);
    } catch (err) {
      setError('Failed to fetch notes');
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteNote = async (id) => {
    if (window.confirm('Are you sure you want to delete this note?')) {
      try {
        await notesService.deleteNote(id);
        setNotes(notes.filter(note => note._id !== id));
      } catch (err) {
        setError('Failed to delete note');
      }
    }
  };

  const handleProcessNote = async (id) => {
    try {
      await aiService.processNote(id);
      fetchNotes();
    } catch (err) {
      setError('Failed to process note');
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h1>My Study Notes</h1>
        <button className="btn-primary" onClick={() => navigate('/create-note')}>
          + Create New Note
        </button>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="notes-grid">
        {notes.length === 0 ? (
          <div className="empty-state">
            <p>No notes yet. Create your first note to get started!</p>
            <button className="btn-primary" onClick={() => navigate('/create-note')}>
              Create Note
            </button>
          </div>
        ) : (
          notes.map((note) => (
            <div key={note._id} className="note-card card">
              <h3>{note.title}</h3>
              <p className="subject-tag">{note.subject}</p>
              <p className="preview">{note.content.substring(0, 100)}...</p>
              <div className="note-actions">
                <button
                  className="btn-secondary"
                  onClick={() => navigate(`/note/${note._id}`)}
                >
                  View
                </button>
                {!note.isProcessed && (
                  <button
                    className="btn-success"
                    onClick={() => handleProcessNote(note._id)}
                  >
                    Process with AI
                  </button>
                )}
                <button
                  className="btn-danger"
                  onClick={() => handleDeleteNote(note._id)}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default Dashboard;
