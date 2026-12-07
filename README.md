# Travaux pratiques MERN

Ferdaous Ben Taleb

Chaque dossier contient une version indépendante du projet.

| TP | Sujet | Compte rendu |
| --- | --- | --- |
| [TP1](TP1/) | JavaScript et API REST avec Express | |
| [TP2](TP2/) | Routes, contrôleurs et validation | |
| [TP3](TP3/) | MongoDB et Mongoose | |
| [TP4](TP4/) | Authentification JWT et routes protégées | |
| [TP5](TP5/) | Composants React, compteur et chronomètre | [PDF](docs/seance5/Compte_rendu_S5.pdf) |
| [TP6](TP6/) | Panier avec Redux Toolkit | [PDF](docs/seance6/Compte_rendu_S6.pdf) |
| [TP7](TP7/) | React Router et Axios | [PDF](docs/seance7/Compte_rendu_S7.pdf) |
| [TP8](TP8/) | Connexion avec React, Redux et JWT | [PDF](docs/seance8/Compte_rendu_S8.pdf) |
| [TP9](TP9/) | Rédaction et résumé avec Gemini | |

## Lancer un TP

Ouvrir le dossier choisi dans un terminal et lancer `npm ci`.

- TP1 à TP6 — Lancer `npm run dev`. Pour les exercices JavaScript du TP1, utiliser `node exercices_js.js`.
- TP7 à TP9 — Lancer `npm run server` puis `npm run dev` dans un deuxième terminal du même dossier. Arrêter le TP précédent pour libérer les ports.

## Configuration locale

Pour le TP3 et le TP4, démarrer MongoDB et créer un fichier `.env` dans chaque dossier.

### TP3

```env
PORT=3002
MONGODB_URI=mongodb://127.0.0.1:27017/mern_tp3
```

### TP4

```env
PORT=3003
MONGODB_URI=mongodb://127.0.0.1:27017/mern_tp4
JWT_SECRET=remplacer_par_une_valeur_secrete
```

### TP9

Copier `.env.example` dans `.env` et définir une valeur privée pour `JWT_SECRET`. Sans clé Gemini, le TP utilise le mode démo. Sans adresse MongoDB, le serveur conserve les données en mémoire.
