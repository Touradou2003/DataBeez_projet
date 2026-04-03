// Routes pour la gestion des notes
// Définit les endpoints REST pour CRUD des notes

const express = require('express');
const router = express.Router();
const noteController = require('../controllers/noteController');

// GET /api/notes - Récupérer toutes les notes
router.get('/', noteController.getNotes);

// POST /api/notes - Créer une nouvelle note
router.post('/', noteController.createNote);

// PUT /api/notes/:id - Mettre à jour une note
router.put('/:id', noteController.updateNote);

// DELETE /api/notes/:id - Supprimer une note
router.delete('/:id', noteController.deleteNote);

// GET /api/notes/stats - Récupérer les statistiques
router.get('/stats', noteController.getStats);

module.exports = router;