// Modèle pour les notes
// Définit le chemin du fichier JSON des notes locales

const path = require('path');

const LOCAL_NOTES_FILE = path.resolve(__dirname, '../notes_local.json');

module.exports = { LOCAL_NOTES_FILE };