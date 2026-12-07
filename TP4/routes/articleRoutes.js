const express = require('express');

const router = express.Router();
const articleController = require('../controllers/articleController.js');
const { protect } = require('../middlewares/authMiddleware.js');

router.get('/', articleController.getAllArticles);
router.get('/my-articles', protect, articleController.getMyArticles);
router.get('/:id', articleController.getArticleById);
router.post('/', protect, articleController.createArticle);
router.put('/:id', protect, articleController.updateArticle);
router.delete('/:id', protect, articleController.deleteArticle);

module.exports = router;
