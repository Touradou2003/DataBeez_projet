// Service de gestion du stockage MinIO
// Gère l'interaction avec MinIO pour le stockage des notes, avec fallback local

const Minio = require('minio');
const path = require('path');
require('dotenv').config();

// Configuration du client MinIO
const minioClient = new Minio.Client({
  endPoint: process.env.MINIO_ENDPOINT || 'localhost',
  port: parseInt(process.env.MINIO_PORT || '9000', 10),
  useSSL: process.env.MINIO_USE_SSL === 'true',
  accessKey: process.env.MINIO_ACCESS_KEY || 'minioadmin',
  secretKey: process.env.MINIO_SECRET_KEY || 'minioadmin',
});

const BUCKET = process.env.MINIO_BUCKET || 'project-notes';
let minioReady = false;

// Initialiser le bucket MinIO
async function initBucket() {
  try {
    const exists = await minioClient.bucketExists(BUCKET);
    if (!exists) {
      await minioClient.makeBucket(BUCKET);
      console.log(`Created bucket ${BUCKET}`);
    }
    minioReady = true;
  } catch (err) {
    minioReady = false;
    console.warn('MinIO unavailable; fallback local notes store active', err.message || err);
  }
}

// Générer la clé pour une note
function noteKey(noteId) {
  return `notes/${noteId}.json`;
}

// Récupérer une note depuis le stockage (MinIO ou local)
async function getNoteFromStorage(noteId) {
  if (!minioReady) {
    const { localNotes } = require('./fileService');
    return localNotes.find((n) => n.id === noteId) || null;
  }

  const key = noteKey(noteId);
  return new Promise((resolve, reject) => {
    minioClient.getObject(BUCKET, key, (err, stream) => {
      if (err) return reject(err);
      let data = '';
      stream.on('data', (chunk) => {
        data += chunk.toString();
      });
      stream.on('end', () => {
        try {
          resolve(JSON.parse(data));
        } catch (parseErr) {
          reject(parseErr);
        }
      });
      stream.on('error', reject);
    });
  });
}

// Lister les objets dans un préfixe
async function listObjects(prefix) {
  if (!minioReady) {
    const { localNotes } = require('./fileService');
    return localNotes.map((note) => ({ name: noteKey(note.id) }));
  }

  return new Promise((resolve, reject) => {
    const items = [];
    const stream = minioClient.listObjectsV2(BUCKET, prefix, true);
    stream.on('data', (obj) => items.push(obj));
    stream.on('end', () => resolve(items));
    stream.on('error', reject);
  });
}

// Sauvegarder une note (MinIO ou local)
async function saveNote(note) {
  if (!minioReady) {
    const { localNotes, saveLocalNotes } = require('./fileService');
    const existingIndex = localNotes.findIndex((n) => n.id === note.id);
    if (existingIndex >= 0) {
      localNotes[existingIndex] = note;
    } else {
      localNotes.push(note);
    }
    saveLocalNotes(localNotes);
    return note;
  }

  const key = noteKey(note.id);
  const data = Buffer.from(JSON.stringify(note, null, 2), 'utf-8');
  await minioClient.putObject(BUCKET, key, data, data.length, {
    'Content-Type': 'application/json',
  });
  return note;
}

// Supprimer une note
async function deleteNote(noteId) {
  if (!minioReady) {
    const { localNotes, saveLocalNotes } = require('./fileService');
    const before = localNotes.length;
    localNotes.splice(localNotes.findIndex((n) => n.id === noteId), 1);
    saveLocalNotes(localNotes);
    return before !== localNotes.length;
  }

  const key = noteKey(noteId);
  await minioClient.removeObject(BUCKET, key);
  return true;
}

// Récupérer toutes les notes
async function getAllNotes() {
  if (!minioReady) {
    const { localNotes } = require('./fileService');
    return [...localNotes].sort((a, b) => new Date(b.updatedAt || b.createdAt) - new Date(a.updatedAt || a.createdAt));
  }

  const objects = await listObjects('notes/');
  const notes = await Promise.all(objects.map(async (obj) => {
    try {
      return await getNoteFromStorage(path.basename(obj.name, '.json'));
    } catch (err) {
      console.warn('Error parsing note:', obj.name, err);
      return null;
    }
  }));

  return notes.filter(Boolean);
}

module.exports = {
  BUCKET,
  initBucket,
  minioReady,
  getNoteFromStorage,
  listObjects,
  saveNote,
  deleteNote,
  getAllNotes,
};