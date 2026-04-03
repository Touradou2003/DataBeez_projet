# Application de gestion de projets + notes d'avancement (MinIO S3)

## 🎯 Objectif
Application fullstack pour créer/gérer des projets et des notes d'avancement persistées dans un bucket S3 (MinIO). Idéale pour suivre l'évolution de projets DeFi ou autres.

## ✨ Fonctionnalités
- **Gestion de projets** : Créer, modifier, supprimer des projets.
- **Notes d'avancement** : Ajouter des notes avec titre, description et tags.
- **Stockage persistant** : Utilisation de MinIO (S3-compatible) pour les notes, avec fallback local.
- **Dashboard** : Statistiques sur les projets et notes.
- **Mode sombre** : Interface adaptable (clair/sombre).
- **Responsive** : Fonctionne sur desktop et mobile.

## ⚙️ Architecture
- **Backend** (`back/`) : API Node.js + Express, structurée en routes, contrôleurs et services.
- **Frontend** (`front/`) : Application React avec hooks et CSS modulaire.
- **Stockage** : MinIO pour les notes (cloud-like), fichiers JSON locaux pour les projets.

## 🚀 Prérequis
- Node.js 18+ installé
- Docker et Docker Compose (pour le déploiement facile)
- MinIO en cours d'exécution (ou laisser Docker le gérer)

## 📦 Installation et Lancement

### Avec Docker (Recommandé)
```bash
# Depuis le dossier racine 'defi'
docker-compose up -d
```
- **Backend** : http://localhost:4000
- **Frontend** : http://localhost:3000
- **MinIO Console** : http://localhost:9001 (login: `minioadmin` / `minioadmin`)

### Installation Manuelle
#### Backend
```bash
cd back
npm install
cp .env.example .env  # Ajuster les variables MinIO si nécessaire
npm start
```

#### Frontend
```bash
cd front
npm install
npm start
```

## 🪣 Configuration MinIO
- **Endpoint** : `localhost` (ou `minio` en Docker)
- **Port** : `9000`
- **Access Key** : `minioadmin`
- **Secret Key** : `minioadmin`
- **Bucket** : `project-notes` (créé automatiquement)

## 🔌 API REST

### Projets
- `GET /api/projects` : Liste tous les projets
- `POST /api/projects` : Créer un projet (body: `{title, description}`)
- `PUT /api/projects/:id` : Modifier un projet
- `DELETE /api/projects/:id` : Supprimer un projet et ses notes
- `GET /api/projects/:projectId/notes` : Notes d'un projet

### Notes
- `GET /api/notes` : Liste toutes les notes
- `POST /api/notes` : Créer une note (body: `{projectId, title, description, tags}`)
- `PUT /api/notes/:id` : Modifier une note
- `DELETE /api/notes/:id` : Supprimer une note

### Statistiques
- `GET /api/notes/stats` : Statistiques globales (projets, notes, détails par projet)

## 🎨 Utilisation
1. **Créer un projet** : Utilisez le panneau latéral pour ajouter un titre et description.
2. **Ajouter des notes** : Sélectionnez un projet, remplissez titre, description et tags (optionnel).
3. **Tags** : Séparez par virgules (ex. "urgent, DeFi, bug").
4. **Mode sombre** : Bouton en haut à droite pour basculer.
5. **Dashboard** : Stats affichées en haut (total projets/notes).

## 🛠️ Développement
- **Backend** : `npm run dev` (si configuré) ou `node index.js`
- **Frontend** : `npm start` pour le dev server
- **Tests** : Ajouter des tests unitaires avec Jest (non implémenté)

## 📁 Structure des Dossiers
```
defi/
├── back/
│   ├── controllers/     # Logique métier
│   ├── models/          # Définition des données
│   ├── routes/          # Endpoints API
│   ├── services/        # MinIO et gestion fichiers
│   ├── index.js         # Point d'entrée
│   └── Dockerfile
├── front/
│   ├── src/
│   │   ├── App.js       # Composant principal
│   │   └── App.css      # Styles
│   └── Dockerfile
├── docker-compose.yml   # Orchestration
└── README.md
```

## 🤝 Contribution
- Fork le repo, crée une branche feature, pull request.
- Respecte la structure modulaire (MVC-like).

## 📄 Licence
MIT - Libre d'utilisation.

## 🆘 Support
- Vérifiez les logs Docker : `docker-compose logs`
- Backend logs : `docker logs defi-backend`
- Frontend : Console navigateur

Améliorez votre gestion de projets DeFi avec cette app ! 🚀
- `GET /api/projects` : Liste projets
- `POST /api/projects` : Crée projet
- `PUT /api/projects/:id` : Modifie projet
- `DELETE /api/projects/:id` : Supprime projet + notes
- `GET /api/notes` : Liste toutes les notes
- `GET /api/projects/:projectId/notes` : Notes par projet
- `POST /api/notes` : Crée note
- `PUT /api/notes/:id` : Modifie note
- `DELETE /api/notes/:id` : Supprime note

## 🧩 Fonctionnalités implémentées
- Création / édition / suppression de projets
- Sélection d’un projet et tri `createdAt`
- Ajout / édition / suppression de notes
- Persistance des notes dans Minio (S3)
- projet -> notes liées via `projectId`

## 📸 Captures d'écran
![alt text](image.png)
![alt text](image-1.png)
![alt text](image-2.png)