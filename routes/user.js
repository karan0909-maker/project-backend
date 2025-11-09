const express = require("express");
const router = express.Router() // Create a router object
const User = require("../models/user");
const wrapAsync = require("../utils/wrapAsync");
const passport = require("passport")
const {saveRedirectUrl} = require("../middleware")
const {signUp, renderSignUpForm, renderlogInForm, logIn, logOut} = require("../controller/user")

router.get("/signup", renderSignUpForm)

router.post("/signup", wrapAsync(signUp))

router.get("/login", renderlogInForm)

router.post("/login", saveRedirectUrl, passport.authenticate("local", {
    failureRedirect: "/login",
    failureFlash: true,
}),
    logIn
)

router.get("/logout", logOut)

module.exports = router