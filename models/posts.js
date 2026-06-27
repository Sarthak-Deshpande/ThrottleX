const mongoose = require("mongoose");
const Schema = mongoose.Schema;
const Comment = require("./comment.js");
const User = require("./user.js");

const postSchema = new Schema({
    title: {
        type: String,
        required: true
    },
    description: {
        type: String,
        required: true
    },
    image: {
        url: String,
        filename: String,
    },
    bikeName: {
        type: String,
        required: true        
    },
    bikeCC: {
        type: Number,        
    },
    rideTags: {
        type: [String],        
    },
    location: {
        type: String,        
    },
    country: {
        type: String,
    },
    likes: [
        {
            type: Schema.Types.ObjectId,
            ref: "User"
        }
    ],
    comments: [
        {
            type: Schema.Types.ObjectId,
            ref: "Comment"
        }
    ],
    author: {
        type: Schema.Types.ObjectId,
        ref: "User",
    }
}, { timestamps: true });

postSchema.post("findOneAndDelete", async (post) => {
    if(post){
        await Comment.deleteMany({_id : {$in: post.comments}});
    }
});

const Post = mongoose.model("Post", postSchema);
module.exports = Post;