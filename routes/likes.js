const express = require("express");
const router = express.Router();
const { isLoggedIn } = require("../middleware.js");
const wrapAsync = require("../utils/wrapAsync.js");
const likesController = require("../controller/likes.js");


router.post("/posts/:id/like", isLoggedIn, wrapAsync(likesController.postLikes));

module.exports = router;