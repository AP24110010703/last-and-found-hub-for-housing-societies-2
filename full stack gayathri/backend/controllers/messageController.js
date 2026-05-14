const Message = require('../models/Message');

// @desc    Send a message
// @route   POST /api/messages
const sendMessage = async (req, res) => {
    const { receiverId, postId, messageText } = req.body;

    const message = new Message({
        senderId: req.user._id,
        receiverId,
        postId,
        messageText,
    });

    const createdMessage = await message.save();
    res.status(201).json(createdMessage);
};

// @desc    Get messages for a post or user
// @route   GET /api/messages/:postId
const getMessagesByPost = async (req, res) => {
    const messages = await Message.find({ postId: req.params.postId })
        .populate('senderId', 'name email')
        .populate('receiverId', 'name email')
        .sort({ timestamp: 1 });
    res.json(messages);
};

// @desc    Get all user messages (Dashboard)
// @route   GET /api/messages/my-messages
const getMyMessages = async (req, res) => {
    const messages = await Message.find({
        $or: [{ senderId: req.user._id }, { receiverId: req.user._id }]
    })
    .populate('senderId', 'name email')
    .populate('receiverId', 'name email')
    .populate('postId', 'title')
    .sort({ timestamp: -1 });
    
    res.json(messages);
};

module.exports = { sendMessage, getMessagesByPost, getMyMessages };
