const express = require('express');
const articleRoutes = require('./routes/articleRoutes');
const userRoutes = require('./routes/userRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'API du blog - TP2' });
});

app.use('/api/articles', articleRoutes);
app.use('/api/users', userRoutes);

app.listen(PORT, () => {
  console.log(`Serveur disponible sur http://localhost:${PORT}`);
});
