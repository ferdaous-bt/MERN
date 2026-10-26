const Article = require('../models/articleModel');

// GET /api/articles
const getAllArticles = async (req, res) => {
  try {
    const articles = await Article.find().populate(
      'author',
      'name email role'
    );
    return res.status(200).json(articles);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// POST /api/articles
const createArticle = async (req, res) => {
  try {
    const { title, content } = req.body;

    if (!title || !content) {
      return res.status(400).json({
        message: 'Titre et contenu obligatoires'
      });
    }

    const newArticle = await Article.create({
      title,
      content,
      author: req.user._id
    });

    const populatedArticle = await newArticle.populate(
      'author',
      'name email role'
    );

    return res.status(201).json(populatedArticle);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// GET /api/articles/:id
const getArticleById = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id).populate(
      'author',
      'name email role'
    );

    if (!article) {
      return res.status(404).json({ message: 'Article not found' });
    }

    return res.status(200).json(article);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Invalid resource identifier (ObjectId expected)'
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

// GET /api/articles/my-articles
const getMyArticles = async (req, res) => {
  try {
    const articles = await Article.find({
      author: req.user._id
    }).populate('author', 'name email role');

    return res.status(200).json(articles);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
};

// PUT /api/articles/:id
const updateArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: 'Article non trouve'
      });
    }

    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: "Action interdite : vous n'etes pas l'auteur de cet article"
      });
    }

    article.title = req.body.title || article.title;
    article.content = req.body.content || article.content;

    const updatedArticle = await article.save();
    const populatedArticle = await updatedArticle.populate(
      'author',
      'name email role'
    );

    return res.status(200).json(populatedArticle);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant invalide'
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

// DELETE /api/articles/:id
const deleteArticle = async (req, res) => {
  try {
    const article = await Article.findById(req.params.id);

    if (!article) {
      return res.status(404).json({
        message: 'Article non trouve'
      });
    }

    if (
      article.author.toString() !== req.user._id.toString() &&
      req.user.role !== 'admin'
    ) {
      return res.status(403).json({
        message: "Action interdite : vous n'etes pas l'auteur de cet article"
      });
    }

    await Article.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      message: 'Article supprime avec succes',
      id: req.params.id
    });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({
        message: 'Identifiant invalide'
      });
    }

    return res.status(500).json({ message: err.message });
  }
};

module.exports = {
  getAllArticles,
  getMyArticles,
  createArticle,
  getArticleById,
  updateArticle,
  deleteArticle
};
