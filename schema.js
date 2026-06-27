const Joi = require("joi");

const postSchema = Joi.object({
    post: Joi.object({
        title: Joi.string().min(3).max(100).required(),
        bikeName: Joi.string().min(2).max(60).required(),
        bikeCC: Joi.number().min(50).max(2500).allow(""),
        description: Joi.string().min(10).max(1000).required(),
        location: Joi.string().max(80).allow(""),
        country: Joi.string().max(56).allow(""),
        rideTags: Joi.string().allow(""),
    }).required(),
});

const commentSchema = Joi.object({
    comment: Joi.object({
        content: Joi.string().min(1).max(500).required(),
    }).required(),
});

const userSchema = Joi.object({
    user: Joi.object({
        username: Joi.string().min(3).max(30).required(),
        email: Joi.string().email().required(),
        password: Joi.string().min(6).required(),
    }).required(),
});

module.exports = { postSchema, commentSchema, userSchema };