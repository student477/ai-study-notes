const Note = require('../models/Note');
const { OpenAI } = require('openai');

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Summarize Notes
exports.summarizeNotes = async (req, res) => {
  try {
    const { content } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const message = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful study assistant. Provide a concise summary of the given study notes.',
        },
        {
          role: 'user',
          content: `Please summarize the following notes:\n\n${content}`,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const summary = message.choices[0].message.content;

    res.status(200).json({
      success: true,
      summary,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Generate Quiz
exports.generateQuiz = async (req, res) => {
  try {
    const { content, difficulty = 'medium' } = req.body;

    if (!content) {
      return res.status(400).json({ error: 'Content is required' });
    }

    const message = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are a quiz generator. Create a ${difficulty} quiz based on the given content. Return the quiz as a JSON array with objects containing: question, options (array of 4 options), and correctAnswer (index 0-3).`,
        },
        {
          role: 'user',
          content: `Generate a ${difficulty} quiz with 5 questions from this content:\n\n${content}`,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const quizText = message.choices[0].message.content;
    const jsonMatch = quizText.match(/\[[\s\S]*\]/);
    const quiz = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

    res.status(200).json({
      success: true,
      quiz,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

// Process Note with AI
exports.processNoteWithAI = async (req, res) => {
  try {
    const note = await Note.findById(req.params.noteId);

    if (!note || note.userId.toString() !== req.userId) {
      return res.status(404).json({ error: 'Note not found' });
    }

    // Generate Summary
    const summaryMessage = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a helpful study assistant. Provide a concise summary of the given study notes.',
        },
        {
          role: 'user',
          content: `Please summarize the following notes:\n\n${note.content}`,
        },
      ],
      max_tokens: 500,
      temperature: 0.7,
    });

    const summary = summaryMessage.choices[0].message.content;

    // Generate Quiz
    const quizMessage = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are a quiz generator. Create medium difficulty quiz based on the given content. Return the quiz as a JSON array with objects containing: question, options (array of 4 options), and correctAnswer (index 0-3).',
        },
        {
          role: 'user',
          content: `Generate a medium difficulty quiz with 5 questions from this content:\n\n${note.content}`,
        },
      ],
      max_tokens: 1000,
      temperature: 0.7,
    });

    const quizText = quizMessage.choices[0].message.content;
    const jsonMatch = quizText.match(/\[[\s\S]*\]/);
    const quiz = jsonMatch ? JSON.parse(jsonMatch[0]) : [];

    // Update note
    note.summary = summary;
    note.quiz = quiz;
    note.isProcessed = true;
    await note.save();

    res.status(200).json({
      success: true,
      note,
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
