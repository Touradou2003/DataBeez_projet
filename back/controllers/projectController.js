// Contrôleur pour la logique métier des projets
// Gère les opérations CRUD sur les projets

const { randomUUID } = require('crypto');
const { projects, saveProjects } = require('../services/fileService');
const { listObjects, getNoteFromStorage, deleteNote } = require('../services/minioService');
const path = require('path');

// Récupérer tous les projets, triés par date de création décroissante
async function getProjects(req, res) {
  const sorted = [...projects].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  res.json(sorted);
}

// Créer un nouveau projet avec validation des champs requis
async function createProject(req, res) {
  const { title, description } = req.body;
  if (!title || !description) {
    return res.status(400).json({ message: 'title and description required' });
  }
  const newProject = {
    id: randomUUID(),
    title,
    description,
    createdAt: new Date().toISOString(),
  };
  projects.push(newProject);
  saveProjects();
  res.status(201).json(newProject);
}

// Mettre à jour un projet existant
async function updateProject(req, res) {
  const { id } = req.params;
  const { title, description } = req.body;
  const project = projects.find((p) => p.id === id);
  if (!project) return res.status(404).json({ message: 'Project not found' });
  if (title) project.title = title;
  if (description) project.description = description;
  saveProjects();
  res.json(project);
}

// Supprimer un projet et toutes ses notes associées
async function deleteProject(req, res) {
  const { id } = req.params;
  const exists = projects.some((p) => p.id === id);
  if (!exists) return res.status(404).json({ message: 'Project not found' });
  projects.splice(projects.findIndex((p) => p.id === id), 1);
  saveProjects();

  // Supprimer les notes associées au projet
  try {
    const noteObjects = await listObjects('notes/');
    for (const obj of noteObjects) {
      const noteId = path.basename(obj.name, '.json');
      try {
        const note = await getNoteFromStorage(noteId);
        if (note.projectId === id) {
          await deleteNote(noteId);
        }
      } catch (e) {
        console.warn('Error deleting note', noteId, e);
      }
    }
  } catch (bucketErr) {
    console.warn('Error listing notes for project deletion', bucketErr);
  }

  res.json({ message: 'Project deleted' });
}

module.exports = {
  getProjects,
  createProject,
  updateProject,
  deleteProject,
};