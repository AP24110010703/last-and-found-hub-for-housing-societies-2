const express = require('express');
const router = express.Router();
const {
    sendMessage,
    getMessagesByPost,
    getMyMessages,
} = require('../controllers/messageController');
const { protect } = require('../middleware/authMiddleware');

router.route('/').post(protect, sendMessage);
router.get('/my-messages', protect, getMyMessages);
router.get('/:postId', protect, getMessagesByPost);

module.exports = router;
