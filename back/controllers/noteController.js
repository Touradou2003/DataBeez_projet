// Contrôleur pour la logique métier des notes
// Gère les opérations CRUD sur les notes avec stockage MinIO ou local

const { randomUUID } = require('crypto');
const { projects } = require('../services/fileService');
const { getAllNotes, saveNote, getNoteFromStorage, deleteNote } = require('../services/minioService');

// Récupérer toutes les notes, triées par date de mise à jour décroissante
async function getNotes(req, res) {
  try {
    const notes = await getAllNotes();
    res.json(notes.sort((a,b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch notes' });
  }
}

// Récupérer les notes d'un projet spécifique
async function getProjectNotes(req, res) {
  const { projectId } = req.params;
  try {
    const notes = await getAllNotes();
    const filtered = notes.filter((n) => n.projectId === projectId);
    res.json(filtered.sort((a,b) => new Date(b.createdAt) - new Date(a.createdAt)));
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch project notes' });
  }
}

// Créer une nouvelle note avec validation
async function createNote(req, res) {
  const { projectId, title, description, tags } = req.body;
  if (!projectId || !title || !description) {
    return res.status(400).json({ message: 'projectId, title and description required' });
  }

  if (!projects.some((p) => p.id === projectId)) {
    return res.status(400).json({ message: 'projectId not found' });
  }

  const note = {
    id: randomUUID(),
    projectId,
    title,
    description,
    tags: tags || [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };

  try {
    await saveNote(note);
    res.status(201).json(note);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Could not save note' });
  }
}

// Mettre à jour une note existante
async function updateNote(req, res) {
  const { id } = req.params;
  const { title, description, tags } = req.body;
  try {
    const note = await getNoteFromStorage(id);
    if (!note) return res.status(404).json({ message: 'Note not found' });
    if (title) note.title = title;
    if (description) note.description = description;
    if (tags !== undefined) note.tags = tags;
    note.updatedAt = new Date().toISOString();
    await saveNote(note);
    res.json(note);
  } catch (err) {
    console.error(err);
    res.status(404).json({ message: 'Note not found' });
  }
}

// Supprimer une note
async function deleteNoteHandler(req, res) {
  const { id } = req.params;
  try {
    await deleteNote(id);
    res.json({ message: 'Note deleted' });
  } catch (err) {
    console.error(err);
    res.status(404).json({ message: 'Note not found' });
  }
}

// Récupérer les statistiques
async function getStats(req, res) {
  try {
    const allNotes = await getAllNotes();
    const stats = {
      totalProjects: projects.length,
      totalNotes: allNotes.length,
      notesByProject: projects.map(p => ({
        projectId: p.id,
        projectTitle: p.title,
        noteCount: allNotes.filter(n => n.projectId === p.id).length
      }))
    };
    res.json(stats);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Failed to fetch stats' });
  }
}

module.exports = {
  getNotes,
  getProjectNotes,
  createNote,
  updateNote,
  deleteNote: deleteNoteHandler,
  getStats,
};