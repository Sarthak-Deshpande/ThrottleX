const express = require("express");
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const ExpressError = require("../utils/ExpressError.js");
const Post = require("../models/posts.js");
const { postSchema } = require("../schema.js");
const { isLoggedIn, isPostAuthor } = require("../middleware.js");
const postController = require("../controller/posts.js");
const multer = require("multer");
const { storage } = require("../cloudConfig.js");
const upload = multer({ storage });

// Post Schema Middleware
const validatePost = (req, res, next) => {
    let { error } = postSchema.validate(req.body);

    if (error) {
        let errMsg = error.details.map((el) => el.message).join(", ");
        throw new ExpressError(400, errMsg);
    } else {
        next();
    }
};

// Index route
router.get("/posts", wrapAsync(postController.index));

// New Post
router.get("/posts/new", isLoggedIn, postController.newPostForm);

// show route
router.get("/posts/:id", wrapAsync(postController.showPost));

// Post New
router.post("/posts", isLoggedIn, upload.single("image"), validatePost, wrapAsync(postController.newPost));

// Edit get 
router.get("/posts/:id/edit", isLoggedIn, isPostAuthor, wrapAsync(postController.editPostForm));

router.put("/posts/:id", isLoggedIn, isPostAuthor, upload.single("image"), validatePost, wrapAsync(postController.updatePost));

// Delete Route
router.delete("/posts/:id", isLoggedIn, isPostAuthor, wrapAsync(postController.deletePost));

module.exports = router;