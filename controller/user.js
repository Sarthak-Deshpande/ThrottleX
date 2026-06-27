const User = require("../models/user.js");

module.exports.getSignup = (req, res) => {
    res.render("./users/signup.ejs");
};

module.exports.postSignup = async (req, res, next) => {
    try{
        let { username, email, password } = req.body.user;
        const newUser = new User({username, email});

        const registeredUser = await User.register(newUser, password);
        
        // Auto login after signup
        req.login(registeredUser, (err) => {
            if(err) return next(err);
            req.flash("success", "Welcome to ThrottleX!");
            res.redirect("/posts");
        });
    }
    catch(e){
        req.flash("error", e.message);
        res.redirect("/signup");
    }
};

module.exports.getLogin = (req, res) => {
    res.render("./users/login.ejs");
};

module.exports.postLogin = (req, res) => {
    req.flash("success", "Welcome back, rider!");
    let redirectUrl = res.locals.redirectUrl || "/posts";
    res.redirect(redirectUrl);
};

module.exports.getLogout = (req, res, next) => {
    req.logout((err) => {
        if(err) return next(err);
        req.flash("success", "Logged out successfully!");
        res.redirect("/posts");
    });
};