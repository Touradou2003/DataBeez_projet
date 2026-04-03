// Point d'entrée de l'application backend
// Configure Express, les middlewares, les routes et démarre le serveur

const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Import des services et routes
const { initBucket, BUCKET } = require('./services/minioService');
const projectRoutes = require('./routes/projectRoutes');
const noteRoutes = require('./routes/noteRoutes');

const app = express();
const PORT = process.env.PORT || 4000;

// Middlewares globaux
app.use(cors());
app.use(express.json());

// Initialisation du stockage MinIO
initBucket();

// Configuration des routes API
app.use('/api/projects', projectRoutes);
app.use('/api/notes', noteRoutes);

// Démarrage du serveur
app.listen(PORT, () => {
  console.log(`Backend listening on http://localhost:${PORT}`);
  console.log(`Using MinIO bucket: ${BUCKET}`);
});
