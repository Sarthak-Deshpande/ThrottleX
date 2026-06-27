const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const User = require("./user.js");
const Post = require("./posts.js");

const commentSchema = new Schema({
    content: { 
        type: String, 
        required: true 
    },
    author: { 
        type: Schema.Types.ObjectId, 
        ref: "User" 
    },
    post: { 
        type: Schema.Types.ObjectId, 
        ref: "Post" 
    },
}, { timestamps: true });

const Comment = mongoose.model("Comment", commentSchema);
module.exports = Comment;