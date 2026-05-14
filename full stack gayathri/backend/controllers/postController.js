const Post = require('../models/Post');

// @desc    Create new post
// @route   POST /api/posts
const createPost = async (req, res) => {
    const { title, description, category, location, date, image, postType } = req.body;

    const post = new Post({
        userId: req.user._id,
        title,
        description,
        category,
        location,
        date,
        image,
        postType,
    });

    const createdPost = await post.save();
    res.status(201).json(createdPost);
};

// @desc    Get all posts
// @route   GET /api/posts
const getPosts = async (req, res) => {
    const { category, postType, search } = req.query;
    let query = {};

    if (category) query.category = category;
    if (postType) query.postType = postType;
    if (search) {
        query.$or = [
            { title: { $regex: search, $options: 'i' } },
            { description: { $regex: search, $options: 'i' } },
            { location: { $regex: search, $options: 'i' } },
        ];
    }

    const posts = await Post.find(query).populate('userId', 'name email').sort({ createdAt: -1 });
    res.json(posts);
};

// @desc    Get post by ID
// @route   GET /api/posts/:id
const getPostById = async (req, res) => {
    const post = await Post.findById(req.params.id).populate('userId', 'name email');
    if (post) {
        res.json(post);
    } else {
        res.status(404);
        throw new Error('Post not found');
    }
};

// @desc    Update post
// @route   PUT /api/posts/:id
const updatePost = async (req, res) => {
    const post = await Post.findById(req.params.id);

    if (post) {
        if (post.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized');
        }

        post.title = req.body.title || post.title;
        post.description = req.body.description || post.description;
        post.category = req.body.category || post.category;
        post.location = req.body.location || post.location;
        post.date = req.body.date || post.date;
        post.image = req.body.image || post.image;
        post.postType = req.body.postType || post.postType;
        post.status = req.body.status || post.status;

        const updatedPost = await post.save();
        res.json(updatedPost);
    } else {
        res.status(404);
        throw new Error('Post not found');
    }
};

// @desc    Delete post
// @route   DELETE /api/posts/:id
const deletePost = async (req, res) => {
    const post = await Post.findById(req.params.id);

    if (post) {
        if (post.userId.toString() !== req.user._id.toString()) {
            res.status(401);
            throw new Error('User not authorized');
        }

        await post.deleteOne();
        res.json({ message: 'Post removed' });
    } else {
        res.status(404);
        throw new Error('Post not found');
    }
};

// @desc    Get user's posts
// @route   GET /api/posts/my-posts
const getMyPosts = async (req, res) => {
    const posts = await Post.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(posts);
};

module.exports = { createPost, getPosts, getPostById, updatePost, deletePost, getMyPosts };
