const mongoose = require('mongoose');

const postSchema = mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, required: true, ref: 'User' },
    title: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    location: { type: String, required: true },
    date: { type: Date, required: true },
    image: { type: String },
    postType: { type: String, required: true, enum: ['Lost', 'Found'] },
    status: { type: String, default: 'Active', enum: ['Active', 'Resolved'] },
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Post', postSchema);
