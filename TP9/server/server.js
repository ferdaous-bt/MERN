import 'dotenv/config';
import { randomUUID } from 'node:crypto';
import { collection, Article } from './storage.js';
import aiRoutes from './routes/aiRoutes.js';
import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import authRoutes from './routes/authRoutes.js';
import { protect } from './middleware/authMiddleware.js';

const app = express();
const PORT = process.env.PORT || 5000;

app.disable('x-powered-by');

if (process.env.RENDER) app.set('trust proxy', 1);
const origins = (process.env.CORS_ORIGINS || 'http://localhost:5173').split(',').map(url => url.trim());
app.use(cors({ origin: origins }));
if (process.env.MONGO_URI) await mongoose.connect(process.env.MONGO_URI);
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    database: process.env.MONGO_URI ? (mongoose.connection.readyState === 1 ? 'connected' : 'connecting') : 'memory-demo',
    uptimeSeconds: Math.floor(process.uptime())
  });
});
app.use(express.json());

const exemples = [
  {
    id: '1',
    titre: 'Architecture BFF : Proteger sa Cle Gemini cote Express',
    auteur: 'Dr. Abdelweheb GUEDDES',
    categorie: 'IA & Securite',
    contenu:
      'Une cle API LLM ne doit jamais figurer dans le code React. Le serveur Express agit comme proxy BFF authentifie par JWT afin d isoler GEMINI_API_KEY dans .env.'
  },
  {
    id: '2',
    titre: 'Deploiement Cloud MERN : Atlas, Render et Vercel',
    auteur: 'Equipe Polytech Sousse',
    categorie: 'DevOps',
    contenu:
      'Le passage en production decouple le bundle statique React (Vercel + vercel.json) de l API REST Express (Render + CORS_ORIGINS + /api/health).'
  }
];

const articles = collection(Article, exemples);
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

app.get('/api/articles', async (req, res) => res.status(200).json(await articles.list()));

app.get('/api/articles/:id', async (req, res) => {
  const art = await articles.find('id', req.params.id);
  if (!art) return res.status(404).json({ message: 'Article introuvable.' });
  res.status(200).json(art);
});

app.post('/api/articles', protect, async (req, res) => {
  const { titre, categorie, contenu } = req.body;
  if (!titre || !contenu) return res.status(400).json({ message: 'Titre et contenu requis.' });
  const created = { id: randomUUID(), titre, auteur: req.user.name, categorie: categorie || 'MERN', contenu };
  await articles.add(created);
  res.status(201).json(created);
});

app.delete('/api/articles/:id', protect, async (req, res) => {
  await articles.remove(req.params.id);
  res.status(200).json({ message: 'Article supprime.' });
});

app.listen(PORT, () => console.log(`Serveur Express S9 actif sur le port ${PORT}`));
