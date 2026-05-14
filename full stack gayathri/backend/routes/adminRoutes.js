const express = require('express');
const router = express.Router();
const { getAllUsers, deleteUser, getAllPosts, deletePost } = require('../controllers/adminController');
const { protect, admin } = require('../middleware/authMiddleware');

router.get('/users', protect, admin, getAllUsers);
router.delete('/users/:id', protect, admin, deleteUser);
router.get('/posts', protect, admin, getAllPosts);
router.delete('/posts/:id', protect, admin, deletePost);

module.exports = router;
