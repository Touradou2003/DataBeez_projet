// Service de gestion des fichiers locaux
// Gère le chargement et la sauvegarde des données JSON pour projets et notes

const fs = require('fs');
const path = require('path');
const { PROJECTS_FILE } = require('../models/Project');
const { LOCAL_NOTES_FILE } = require('../models/Note');

// Arrays en mémoire pour les données
let projects = [];
let localNotes = [];

// Charger les projets depuis le fichier JSON
function loadProjects() {
  if (fs.existsSync(PROJECTS_FILE)) {
    const payload = fs.readFileSync(PROJECTS_FILE, 'utf-8');
    try {
      projects = JSON.parse(payload);
    } catch (err) {
      projects = [];
    }
  } else {
    projects = [];
  }
}

// Sauvegarder les projets dans le fichier JSON
function saveProjects() {
  fs.writeFileSync(PROJECTS_FILE, JSON.stringify(projects, null, 2), 'utf-8');
}

// Charger les notes locales depuis le fichier JSON
function loadLocalNotes() {
  if (!fs.existsSync(LOCAL_NOTES_FILE)) {
    fs.writeFileSync(LOCAL_NOTES_FILE, '[]', 'utf8');
    return [];
  }
  try {
    return JSON.parse(fs.readFileSync(LOCAL_NOTES_FILE, 'utf8')) || [];
  } catch (err) {
    return [];
  }
}

// Sauvegarder les notes locales dans le fichier JSON
function saveLocalNotes(notes) {
  fs.writeFileSync(LOCAL_NOTES_FILE, JSON.stringify(notes, null, 2), 'utf8');
}

// Initialisation des données au démarrage
loadProjects();
localNotes = loadLocalNotes();

module.exports = {
  projects,
  localNotes,
  loadProjects,
  saveProjects,
  loadLocalNotes,
  saveLocalNotes,
};