const express = require("express");
const router = express.Router({mergeParams: true}) // Create a router object
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js")
const Review = require("../models/reviews.js")
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware.js")
const reviewController = require("../controller/reviews.js")

// Reviews Route
// New Review
router.post("/", isLoggedIn, validateReview, wrapAsync(reviewController.createReview));

// Delete Reviews

router.delete("/:reviewId", isLoggedIn, isReviewAuthor, wrapAsync(reviewController.destroyReview))

module.exports = router