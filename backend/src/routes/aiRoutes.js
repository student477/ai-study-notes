const express = require('express');
const aiController = require('../controllers/aiController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/summarize', auth, aiController.summarizeNotes);
router.post('/generate-quiz', auth, aiController.generateQuiz);
router.post('/process-note/:noteId', auth, aiController.processNoteWithAI);

module.exports = router;
