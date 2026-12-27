
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const upload = require("../middleware/uploadMiddleware");

const {
    createPost,
    getPosts,
    likePost,
    commentPost,
} = require("../controllers/postController");

// Get all posts
router.get("/", getPosts);

// Create post with optional image
router.post("/", protect, upload.single("image"), createPost);

// Like or unlike a post
router.put("/:id/like", protect, likePost);

// Add a comment
router.post("/:id/comment", protect, commentPost);

module.exports = router;
