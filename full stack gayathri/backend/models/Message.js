const mongoose = require('mongoose');

const messageSchema = mongoose.Schema({
    senderId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    receiverId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    postId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'Post' },
    messageText: { type: String, required: true },
    timestamp: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Message', messageSchema);
