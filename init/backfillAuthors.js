const mongoose = require("mongoose");
require("dotenv").config({ path: "../.env" });

const Post = require("../models/posts.js");

const OWNER_ID = "6a3b77f8a53859c81dfc4be8"; // copy from Atlas users collection

async function backfillAuthors() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB connected");

        const result = await Post.updateMany(
            { author: { $exists: false } },   // only posts missing an author
            { $set: { author: OWNER_ID } }
        );

        console.log(`Updated ${result.modifiedCount} posts with owner ID.`);

        mongoose.connection.close();
    } catch (err) {
        console.error("Backfill error:", err);
        mongoose.connection.close();
    }
}

backfillAuthors();