const express = require("express");
const router = express.Router();
const Post = require("../models/Post");
const Comment = require("../models/Comment");

// GET /posts - Get all posts
router.get("/", async (req, res) => {
  try {
    const posts = await Post.find().sort({ createdAt: -1 });
    res.json(posts);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST /posts - Create a new post
router.post("/", async (req, res) => {
  try {
    const { title, content } = req.body;
    if (!title || !content) {
      return res.status(400).json({ error: "title and content are required" });
    }
    const post = await Post.create({ title, content });
    res.status(201).json(post);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// PUT /posts/:id - Update a post
router.put("/:id", async (req, res) => {
  try {
    const { title, content } = req.body;
    const post = await Post.findByIdAndUpdate(
      req.params.id,
      {
        ...(title !== undefined && { title }),
        ...(content !== undefined && { content }),
      },
      { new: true }
    );
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json(post);
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID" });
  }
});

// DELETE /posts/:id - Delete a post and its comments
router.delete("/:id", async (req, res) => {
  try {
    const deleted = await Post.findByIdAndDelete(req.params.id);
    if (!deleted) {
      return res.status(404).json({ error: "Post not found" });
    }
    await Comment.deleteMany({ postId: deleted._id });
    res.status(204).end();
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID" });
  }
});

// POST /posts/:id/comments - Add a comment to a post
router.post("/:id/comments", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    const { content } = req.body;
    if (!content) {
      return res.status(400).json({ error: "content is required" });
    }
    const comment = await Comment.create({ postId: post._id, content });
    res.status(201).json(comment);
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID" });
  }
});

// GET /posts/:id/comments - Get all comments for a post
router.get("/:id/comments", async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    if (!post) {
      return res.status(404).json({ error: "Post not found" });
    }
    const comments = await Comment.find({ postId: post._id });
    res.json(comments);
  } catch (err) {
    res.status(400).json({ error: "Invalid post ID" });
  }
});

module.exports = router;