import { collection, User } from '../storage.js';
import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../middleware/authMiddleware.js';

const router = express.Router();

const users = collection(User, [
  {
    id: 'u1',
    name: 'Etudiant Polytech',
    email: 'etudiant@polytecsousse.tn',
    passwordHash: bcrypt.hashSync('mern2026', 10),
    role: 'author'
  }
]);

router.post('/register', async (req, res) => {
  const { name, email, password } = req.body;
  if (![name, email, password].every(value => typeof value === 'string' && value.trim())) {
    return res.status(400).json({ message: 'Tous les champs sont obligatoires.' });
  }
  if (await users.find('email', email)) {
    return res.status(400).json({ message: 'Cet email est deja utilise.' });
  }
  const passwordHash = await bcrypt.hash(password, 10);
  await users.add({ id: 'u' + Date.now(), name, email, passwordHash, role: 'author' });
  res.status(201).json({ message: 'Compte cree avec succes.' });
});

router.post('/login', async (req, res) => {
  const { email, password } = req.body;
  if (typeof email !== 'string' || typeof password !== 'string') {
    return res.status(400).json({ message: 'Identifiants requis.' });
  }
  const user = await users.find('email', email);
  if (!user || !(await bcrypt.compare(password, user.passwordHash))) {
    return res.status(401).json({ message: 'Email ou mot de passe incorrect.' });
  }
  const token = jwt.sign(
    { id: user.id, name: user.name, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: '2h' }
  );
  res.status(200).json({
    token,
    user: { id: user.id, name: user.name, email: user.email, role: user.role }
  });
});

export default router;
