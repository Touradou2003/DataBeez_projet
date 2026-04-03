// Modèle pour les projets
// Définit le chemin du fichier JSON des projets

const path = require('path');

const PROJECTS_FILE = path.resolve(__dirname, '../projects.json');

module.exports = { PROJECTS_FILE };