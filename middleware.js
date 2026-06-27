const Post = require("./models/posts.js");
const Comment = require("./models/comment.js");

module.exports.isLoggedIn = (req, res, next) => {
    if (!req.isAuthenticated()) {
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "You must be logged in to do that!");
        return res.redirect("/login");
    }
    next();
};

module.exports.saveRedirectUrl = (req, res, next) => {
    if(req.session.redirectUrl){
        res.locals.redirectUrl = req.session.redirectUrl;
        delete req.session.redirectUrl;   // clear after use
    }
    next();
};

module.exports.isPostAuthor = async (req, res, next) => {
    let { id } = req.params;
    let post = await Post.findById(id);

    if(!post.author.equals(req.user._id)) {
        req.flash("error", "You are not the owner of this post!");
        return res.redirect(`/posts/${id}`);
    }

    next();
};

module.exports.isCommentAuthor = async (req, res, next) => {
    let { id, commentId } = req.params;
    let comment = await Comment.findById(commentId);

    if (!comment.author || !comment.author.equals(req.user._id)) {
        req.flash("error", "You are not the owner of this comment!");
        return res.redirect(`/posts/${id}`);
    }
    next();
};