import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { notesService, aiService } from '../services/api';
import '../styles/note-detail.css';

function NoteDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [activeTab, setActiveTab] = useState('content');
  const [generatingAI, setGeneratingAI] = useState(false);

  useEffect(() => {
    fetchNote();
  }, [id]);

  const fetchNote = async () => {
    try {
      setLoading(true);
      const response = await notesService.getNoteById(id);
      setNote(response.data.note);
    } catch (err) {
      setError('Failed to fetch note');
    } finally {
      setLoading(false);
    }
  };

  const handleProcessNote = async () => {
    try {
      setGeneratingAI(true);
      await aiService.processNote(id);
      fetchNote();
    } catch (err) {
      setError('Failed to process note with AI');
    } finally {
      setGeneratingAI(false);
    }
  };

  if (loading) {
    return <div className="loading"><div className="spinner"></div></div>;
  }

  if (!note) {
    return <div className="error">Note not found</div>;
  }

  return (
    <div className="note-detail-container">
      <div className="note-header">
        <h1>{note.title}</h1>
        <div className="note-meta">
          <span className="subject-tag">{note.subject}</span>
          <span className="date">{new Date(note.createdAt).toLocaleDateString()}</span>
        </div>
      </div>

      {error && <div className="error">{error}</div>}

      <div className="note-tabs">
        <button
          className={`tab-btn ${activeTab === 'content' ? 'active' : ''}`}
          onClick={() => setActiveTab('content')}
        >
          Content
        </button>
        <button
          className={`tab-btn ${activeTab === 'summary' ? 'active' : ''}`}
          onClick={() => setActiveTab('summary')}
        >
          Summary
        </button>
        <button
          className={`tab-btn ${activeTab === 'quiz' ? 'active' : ''}`}
          onClick={() => setActiveTab('quiz')}
        >
          Quiz
        </button>
      </div>

      <div className="note-content">
        {activeTab === 'content' && (
          <div className="tab-content">
            <p>{note.content}</p>
          </div>
        )}

        {activeTab === 'summary' && (
          <div className="tab-content">
            {!note.isProcessed ? (
              <div className="ai-prompt">
                <p>Click "Generate with AI" to create a summary of this note.</p>
                <button
                  className="btn-success"
                  onClick={handleProcessNote}
                  disabled={generatingAI}
                >
                  {generatingAI ? 'Generating...' : 'Generate with AI'}
                </button>
              </div>
            ) : note.summary ? (
              <div>
                <h3>Summary</h3>
                <p>{note.summary}</p>
              </div>
            ) : (
              <div className="ai-prompt">
                <p>Summary not available yet.</p>
                <button
                  className="btn-success"
                  onClick={handleProcessNote}
                  disabled={generatingAI}
                >
                  {generatingAI ? 'Generating...' : 'Generate Summary'}
                </button>
              </div>
            )}
          </div>
        )}

        {activeTab === 'quiz' && (
          <div className="tab-content">
            {!note.isProcessed ? (
              <div className="ai-prompt">
                <p>Click "Generate with AI" to create a quiz for this note.</p>
                <button
                  className="btn-success"
                  onClick={handleProcessNote}
                  disabled={generatingAI}
                >
                  {generatingAI ? 'Generating...' : 'Generate with AI'}
                </button>
              </div>
            ) : note.quiz && note.quiz.length > 0 ? (
              <div>
                <h3>Quiz Questions</h3>
                {note.quiz.map((question, index) => (
                  <div key={index} className="quiz-question">
                    <h4>Question {index + 1}</h4>
                    <p>{question.question}</p>
                    <div className="quiz-options">
                      {question.options?.map((option, optIndex) => (
                        <label key={optIndex} className="quiz-option">
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={optIndex}
                          />
                          {option}
                        </label>
                      ))}
                    </div>
                    <p className="correct-answer">
                      Correct Answer: {question.options?.[question.correctAnswer]}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="ai-prompt">
                <p>Quiz not available yet.</p>
                <button
                  className="btn-success"
                  onClick={handleProcessNote}
                  disabled={generatingAI}
                >
                  {generatingAI ? 'Generating...' : 'Generate Quiz'}
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      <div className="note-actions">
        <button className="btn-secondary" onClick={() => navigate('/dashboard')}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );
}

export default NoteDetail;
