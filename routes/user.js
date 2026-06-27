const express = require("express");
const router = express.Router();
const passport = require("passport");
const User = require("../models/user.js");
const wrapAsync = require("../utils/wrapAsync.js");
const { saveRedirectUrl } = require("../middleware.js");
const userController = require("../controller/user.js");

router.get("/signup", userController.getSignup);

router.post("/signup", wrapAsync(userController.postSignup));

router.get("/login", userController.getLogin);

router.post("/login", saveRedirectUrl, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
}), userController.postLogin);

router.get("/logout", userController.getLogout);

module.exports = router;