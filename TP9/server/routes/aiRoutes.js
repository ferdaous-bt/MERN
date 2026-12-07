import express from 'express';
import { rateLimit } from 'express-rate-limit';
import { protect } from '../middleware/authMiddleware.js';
import { genererBrouillon, resumerArticle } from '../services/geminiService.js';

const router = express.Router();
const limite = rateLimit({
  windowMs: 60000,
  limit: 10,
  message: { message: 'Limite de dix demandes par minute atteinte.' }
});

router.post('/draft', protect, limite, async (req, res) => {
  const { titre, ton = 'Académique' } = req.body || {};
  if (typeof titre !== 'string' || titre.trim().length < 3) {
    return res.status(400).json({ message: 'Saisissez un titre de trois caractères minimum.' });
  }
  if (!['Académique', 'Vulgarisation', 'Synthétique'].includes(ton)) {
    return res.status(400).json({ message: 'Ton invalide.' });
  }
  try {
    const brouillon = await genererBrouillon(titre.trim(), ton);
    res.json({ brouillon });
  } catch {
    res.status(502).json({ message: 'Impossible de générer le brouillon.' });
  }
});

router.post('/summarize', async (req, res) => {
  const { titre, contenu } = req.body || {};
  if (typeof contenu !== 'string' || contenu.trim().length < 30) {
    return res.status(400).json({ message: 'Le résumé nécessite au moins 30 caractères.' });
  }
  try {
    res.json(await resumerArticle(titre || 'Article MERN', contenu.trim()));
  } catch {
    res.status(502).json({ message: 'Impossible de résumer cet article.' });
  }
});

export default router;
