const express = require("express");
const router = express.Router({ mergeParams: true });
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Post = require("../models/posts.js");
const Comment = require("../models/comment.js");
const { commentSchema } = require("../schema.js");
const { isLoggedIn, isCommentAuthor } = require("../middleware.js");
const commentController = require("../controller/comment.js");

const validateComment = (req, res, next) => {
    let { error } = commentSchema.validate(req.body);
    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Create comment 
router.post("/posts/:id/comments", isLoggedIn, validateComment, wrapAsync(commentController.createComment));

// DELETE comment
router.delete("/posts/:id/comments/:commentId", isLoggedIn, isCommentAuthor, wrapAsync(commentController.deleteComment));

module.exports = router;