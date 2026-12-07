const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

const articles = [
  { id: 1, title: 'Welcome to the blog', author: 'Admin' },
  { id: 2, title: 'My first Express server', author: 'Aya' },
  { id: 3, title: 'Testing an API with Postman', author: 'Aya' }
];

const users = [
  { id: 1, name: 'Aya', email: 'aya@example.com' },
  { id: 2, name: 'Ali', email: 'ali@example.com' },
  { id: 3, name: 'Omar', email: 'omar@example.com' }
];

let nextId = 4;

app.get('/', (req, res) => {
  res.json({ message: 'Hello, I am the blog API' });
});

app.get('/api/articles', (req, res) => {
  const { author } = req.query;
  const result = author
    ? articles.filter((article) => article.author === author)
    : articles;

  res.json({ total: result.length, articles: result });
});

app.get('/api/articles/:id', (req, res) => {

  const id = Number(req.params.id);
  const article = articles.find((item) => item.id === id);

  if (!article) {
    return res.status(404).json({ error: `Article ${id} introuvable` });
  }

  return res.json(article);
});

app.post('/api/articles', (req, res) => {
  const { title, author } = req.body || {};

  if (!title || !author) {
    return res.status(400).json({
      error: 'Title and author are required'
    });
  }

  const newArticle = { id: nextId, title, author };
  nextId += 1;
  articles.push(newArticle);

  return res.status(201).json({
    message: 'Article created',
    article: newArticle
  });
});

app.get('/about', (req, res) => {
  res.json({
    application: 'Blog API',
    student: 'Ferdaous Ben Taleb',
    version: '1.0.0'
  });
});

app.get('/api/users', (req, res) => {
  const { name } = req.query;
  const result = name
    ? users.filter((user) => user.name === name)
    : users;

  res.json(result);
});

app.get('/api/users/:id', (req, res) => {
  const id = Number(req.params.id);
  const user = users.find((item) => item.id === id);

  if (!user) {
    return res.status(404).json({ error: `User ${id} not found` });
  }

  return res.json(user);
});

app.post('/contact', (req, res) => {
  const { email, message } = req.body || {};

  if (!email || !message) {
    return res.status(400).json({
      error: 'Email and message are required'
    });
  }

  return res.status(200).json({
    message: 'Thank you, your message has been received'
  });
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
