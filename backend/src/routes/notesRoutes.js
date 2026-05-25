const express = require('express');
const notesController = require('../controllers/notesController');
const auth = require('../middleware/auth');

const router = express.Router();

router.post('/', auth, notesController.createNote);
router.get('/', auth, notesController.getNotes);
router.get('/:id', auth, notesController.getNoteById);
router.put('/:id', auth, notesController.updateNote);
router.delete('/:id', auth, notesController.deleteNote);

module.exports = router;
