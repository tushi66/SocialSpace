
const Post = require("../models/Post");
const cloudinary = require("../config/cloudinary");

// CREATE POST
const createPost = async (req, res) => {
    try {
        const text = req.body.text || "";
        let image = "";

        if (!text.trim() && !req.file) {
            return res.status(400).json({
                message: "Please provide text or an image.",
            });
        }

        // Upload image to Cloudinary if provided
        if (req.file) {
            const result = await uploadToCloudinary(req.file.buffer);
            image = result.secure_url;
        }

        const post = await Post.create({
            user: req.user._id,
            username: req.user.username,
            text,
            image,
        });

        res.status(201).json({
            message: "Post created successfully",
            post,
        });
    } catch (error) {
        console.error("Create Post Error:", error);

        res.status(500).json({
            message: "Failed to create post",
        });
    }
};

// GET ALL POSTS
// GET POSTS WITH PAGINATION
const getPosts = async (req, res) => {
    try {
        // Get page and limit from query parameters
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(
            50,
            Math.max(1, parseInt(req.query.limit) || 10)
        );

        // Calculate how many posts to skip
        const skip = (page - 1) * limit;

        // Get total number of posts
        const totalPosts = await Post.countDocuments();

        // Fetch posts for the requested page
        const posts = await Post.find()
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalPages = Math.ceil(totalPosts / limit);

        res.status(200).json({
            posts,
            pagination: {
                currentPage: page,
                totalPages,
                totalPosts,
                limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
            },
        });

    } catch (error) {
        console.error("Get Posts Error:", error);

        res.status(500).json({
            message: "Failed to fetch posts",
        });
    }
};

// GET LOGGED-IN USER'S POSTS
const getMyPosts = async (req, res) => {
    try {
        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = Math.min(50, Math.max(1, parseInt(req.query.limit) || 10));

        const skip = (page - 1) * limit;

        const totalPosts = await Post.countDocuments({
            user: req.user._id,
        });

        const posts = await Post.find({
            user: req.user._id,
        })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(limit);

        const totalPages = Math.ceil(totalPosts / limit);

        res.status(200).json({
            posts,
            pagination: {
                currentPage: page,
                totalPages,
                totalPosts,
                limit,
                hasNextPage: page < totalPages,
                hasPrevPage: page > 1,
            },
        });
    } catch (error) {
        console.error("Get My Posts Error:", error);

        res.status(500).json({
            message: "Failed to fetch your posts",
        });
    }
};

// like

const likePost = async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        const userId = req.user._id;

        const alreadyLiked = post.likes.some(
            (like) => like.user.toString() === userId.toString()
        );

        if (alreadyLiked) {
            post.likes = post.likes.filter(
                (like) => like.user.toString() !== userId.toString()
            );

            await post.save();

            return res.status(200).json({
                message: "Post unliked successfully",
                likesCount: post.likes.length,
                likes: post.likes,
            });
        }

        post.likes.push({
            user: userId,
            username: req.user.username,
        });

        await post.save();

        res.status(200).json({
            message: "Post liked successfully",
            likesCount: post.likes.length,
            likes: post.likes,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

// Comment


const commentPost = async (req, res) => {
    try {
        const { text } = req.body;

        if (!text || !text.trim()) {
            return res.status(400).json({
                message: "Comment cannot be empty",
            });
        }

        const post = await Post.findById(req.params.id);

        if (!post) {
            return res.status(404).json({
                message: "Post not found",
            });
        }

        const comment = {
            user: req.user._id,
            username: req.user.username,
            text: text.trim(),
        };

        post.comments.push(comment);

        await post.save();

        res.status(201).json({
            message: "Comment added successfully",
            commentsCount: post.comments.length,
            comments: post.comments,
        });

    } catch (error) {
        res.status(500).json({
            message: error.message,
        });
    }
};

const uploadToCloudinary = (buffer) => {
    return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
            {
                folder: "social-app-posts",
                resource_type: "image",
            },
            (error, result) => {
                if (error) {
                    return reject(error);
                }

                resolve(result);
            }
        );

        stream.end(buffer);
    });
};


module.exports = {
    createPost,
    getPosts,
    getMyPosts,
    likePost,
    commentPost
};
