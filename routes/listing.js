const express = require("express");
const router = express.Router() // Create a router object
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js")
const { isLoggedIn, isOwner, validateListing } = require("../middleware.js");
const { index, renderNewForm, addNewListing, showListing, editListingForm, updateListing, deleteListing } = require("../controller/listing.js");
const multer  = require('multer')
const {storage} = require("../cloudConfig.js")
const upload = multer({ storage })

router.route("/")
.get(wrapAsync(index))
.post(isLoggedIn, upload.single('listing[image]'), validateListing, wrapAsync(addNewListing))


router.get("/new", isLoggedIn, renderNewForm)

router.route("/:id")
.get(wrapAsync(showListing))
.delete(isLoggedIn, isOwner, wrapAsync(deleteListing))

// New Listing

// Edit Route
router.get("/:id/edit", isLoggedIn, wrapAsync(editListingForm))

// Update Route
router.put("/:id/edit", isLoggedIn, isOwner, upload.single('listing[image]'), validateListing, wrapAsync(updateListing))


module.exports = router