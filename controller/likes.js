const Post = require("../models/posts.js");

module.exports.postLikes = async (req, res) => {
    let { id } = req.params;
    let post = await Post.findById(id);

    let userId = req.user._id;
    let alreadyLiked = post.likes.some((likeId) => likeId.equals(userId));

    if (alreadyLiked) {
        // unlike — remove user from likes array
        post.likes.pull(userId);
    } else {
        // like — add user to likes array
        post.likes.push(userId);
    }

    await post.save();
    res.redirect(`/posts/${id}`);
};