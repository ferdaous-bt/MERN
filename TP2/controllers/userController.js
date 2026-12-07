const { estNonVide, estEmailValide } = require('../utils/validators');

let users = [
  { id: 1, name: 'Aya', email: 'aya@example.com', role: 'admin' },
  { id: 2, name: 'Ali', email: 'ali@example.com', role: 'user' }
];
let prochainId = 3;

const getAllUsers = (req, res) => {
  const { role } = req.query;
  let resultat = users;
  if (role) {
    resultat = users.filter(user => user.role === role);
  }
  res.status(200).json(resultat);
};

const getUserById = (req, res) => {
  const id = Number(req.params.id);
  const user = users.find(user => user.id === id);
  if (!user) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }
  res.status(200).json(user);
};

const createUser = (req, res) => {
  const { name, email, role = 'user' } = req.body || {};
  if (!estNonVide(name)) {
    return res.status(400).json({ error: 'Le nom est obligatoire.' });
  }
  if (!estEmailValide(email)) {
    return res.status(400).json({ error: 'L’adresse email doit contenir @ et un point.' });
  }
  const user = { id: prochainId, name, email, role };
  prochainId++;
  users.push(user);
  res.status(201).json({ message: 'Utilisateur créé', user });
};

const deleteUser = (req, res) => {
  const id = Number(req.params.id);
  const existe = users.some(user => user.id === id);
  if (!existe) {
    return res.status(404).json({ error: `Utilisateur ${id} introuvable` });
  }
  users = users.filter(user => user.id !== id);
  res.status(200).json({ message: `Utilisateur ${id} supprimé` });
};

module.exports = { getAllUsers, getUserById, createUser, deleteUser };
