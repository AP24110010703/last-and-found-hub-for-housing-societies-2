const express = require('express');
const router = express.Router();
const {
    createPost,
    getPosts,
    getPostById,
    updatePost,   
    deletePost,
    getMyPosts,
} = require('../controllers/postController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').get(getPosts).post(protect, createPost);
router.get('/my-posts', protect, getMyPosts);
router
    .route('/:id')
    .get(getPostById)
    .put(protect, updatePost)
    .delete(protect, deletePost);

module.exports = router;
    