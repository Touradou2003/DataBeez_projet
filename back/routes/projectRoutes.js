// Routes pour la gestion des projets
// Définit les endpoints REST pour CRUD des projets

const express = require('express');
const router = express.Router();
const projectController = require('../controllers/projectController');
const noteController = require('../controllers/noteController');

// GET /api/projects - Récupérer tous les projets
router.get('/', projectController.getProjects);

// POST /api/projects - Créer un nouveau projet
router.post('/', projectController.createProject);

// PUT /api/projects/:id - Mettre à jour un projet
router.put('/:id', projectController.updateProject);

// DELETE /api/projects/:id - Supprimer un projet
router.delete('/:id', projectController.deleteProject);

// GET /api/projects/:projectId/notes - Récupérer les notes d'un projet
router.get('/:projectId/notes', noteController.getProjectNotes);

module.exports = router;