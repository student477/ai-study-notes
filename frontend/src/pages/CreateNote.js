import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { notesService } from '../services/api';
import '../styles/create-note.css';

function CreateNote() {
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    subject: 'General',
    tags: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const data = {
        ...formData,
        tags: formData.tags.split(',').map((tag) => tag.trim()),
      };
      const response = await notesService.createNote(data);
      navigate(`/note/${response.data.note._id}`);
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to create note');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-note-container">
      <h1>Create New Note</h1>
      <form onSubmit={handleSubmit} className="create-note-form">
        <div className="form-group">
          <label>Title</label>
          <input
            type="text"
            name="title"
            placeholder="Enter note title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label>Subject</label>
          <select name="subject" value={formData.subject} onChange={handleChange}>
            <option>General</option>
            <option>Mathematics</option>
            <option>Science</option>
            <option>History</option>
            <option>Literature</option>
            <option>Other</option>
          </select>
        </div>

        <div className="form-group">
          <label>Content</label>
          <textarea
            name="content"
            placeholder="Paste your study notes here..."
            value={formData.content}
            onChange={handleChange}
            rows="10"
            required
          ></textarea>
        </div>

        <div className="form-group">
          <label>Tags (comma-separated)</label>
          <input
            type="text"
            name="tags"
            placeholder="e.g., important, review, exam"
            value={formData.tags}
            onChange={handleChange}
          />
        </div>

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button type="submit" className="btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Note'}
          </button>
          <button
            type="button"
            className="btn-secondary"
            onClick={() => navigate('/dashboard')}
          >
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateNote;
