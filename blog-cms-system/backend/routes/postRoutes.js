const express = require("express");

const Post = require("../models/Post");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const post = new Post(req.body);

    await post.save();

    res.json({
      message: "Post Created",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

router.get("/", async (req, res) => {
  try {
    const posts = await Post.find();

    res.json(posts);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;