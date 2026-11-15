# Projet MERN - TP1, TP2 et TP3

Projet réalisé par Ferdaous Ben Taleb dans le cadre du cours MERN Stack.

Le projet contient une API REST Express pour gérer des utilisateurs et des articles. Les données sont enregistrées dans MongoDB avec Mongoose.

## Installation

```bash
npm install
```

Créer un fichier `.env` à la racine du projet :

```env
PORT=3000
MONGODB_URI=mongodb://127.0.0.1:27017/blogDB
```

## Lancement

```bash
npm run dev
```

Le serveur est disponible sur `http://localhost:3000`.

## Routes principales

- `GET /api/users`
- `GET /api/users/:id`
- `POST /api/users`
- `DELETE /api/users/:id`
- `GET /api/articles`
- `GET /api/articles/:id`
- `POST /api/articles`
- `PUT /api/articles/:id`
- `DELETE /api/articles/:id`

Le projet vérifie aussi les emails dupliqués, les identifiants MongoDB incorrects et la suppression d'un auteur qui possède déjà un article.

## Séance 5 — Interface React

Le dossier `client/` intègre le compteur de la séance 5 : pas d’incrémentation, historique des actions, sauvegarde dans le navigateur et chronomètre avec pause et nettoyage du timer.

```bash
cd client
npm install
npm run dev
```

Les trois bonus sont intégrés : limites entre -50 et +50, sauvegarde de l’historique et contrôle avec les flèches du clavier.

Le compte rendu se trouve dans [docs/seance5/Compte_rendu_S5.pdf](docs/seance5/Compte_rendu_S5.pdf).
