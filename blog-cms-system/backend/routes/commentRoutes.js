const express = require("express");

const Comment = require("../models/Comment");

const router = express.Router();

router.post("/", async (req, res) => {
  try {
    const comment = new Comment(req.body);

    await comment.save();

    res.json({
      message: "Comment Added",
    });
  } catch (error) {
    res.status(500).json(error);
  }
});

router.get("/", async (req, res) => {
  try {
    const comments = await Comment.find();

    res.json(comments);
  } catch (error) {
    res.status(500).json(error);
  }
});

module.exports = router;