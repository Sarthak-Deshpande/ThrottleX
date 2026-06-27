const Post = require("../models/posts.js");

module.exports.index = async (req, res) => {
    const allPost = await Post.find({})
    res.render("./Posts/index.ejs", {allPost});
};

module.exports.newPostForm = (req, res) => {
    res.render("./Posts/new.ejs");
};

module.exports.showPost = async (req, res) => {
    let { id } = req.params;
    const post = await Post.findById(id).populate({path: "comments", populate: { path: "author" }}).populate("author");
    if(!post){
        req.flash("error", "Post you requested does not exist!");
        return res.redirect("/posts");
    }
    res.render("./Posts/show.ejs", { post });
};

module.exports.newPost = async (req, res, next) => {
    let postData = { ...req.body.post };

    if (postData.rideTags) {
        postData.rideTags = postData.rideTags.split(",").map(tag => tag.trim());
    }

    const newPost = new Post(postData);
    newPost.author = req.user._id;

    if (req.file) {
        newPost.image = { url: req.file.path, filename: req.file.filename };
    }

    await newPost.save();
    req.flash("success", "New ride posted successfully!");
    res.redirect("/posts");
};

module.exports.editPostForm = async (req, res) => {
    let { id } = req.params;
    const post = await Post.findById(id);
    if(!post){
        req.flash("error", "Post you requested does not exist!");
        return res.redirect("/posts");
    }
    res.render("./Posts/edit.ejs", { post });
};

module.exports.updatePost = async (req, res) => {
    let { id } = req.params;

    let updateData = { ...req.body.post };

    // convert comma separated string
    if (updateData.rideTags) {
        updateData.rideTags = updateData.rideTags.split(",").map(tag => tag.trim());
    }

    let post = await Post.findByIdAndUpdate(id, updateData);

    if (req.file) {
        post.image = { url: req.file.path, filename: req.file.filename };
        await post.save();
    }

    req.flash("success", "Post updated!");
    res.redirect(`/posts/${id}`);
};

module.exports.deletePost = async (req, res) => {
    let { id } = req.params;
    let deletePost = await Post.findByIdAndDelete(id);
    req.flash("success", "Post deleted!");
    res.redirect("/posts");
};