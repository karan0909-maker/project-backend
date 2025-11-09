const Listing = require("../models/listing.js")

module.exports.index = async (req, res) => {
    const allListing = await Listing.find({})
    res.render("./listings/index.ejs", { allListing })
}

module.exports.renderNewForm = (req, res) => {
    res.render("./listings/new.ejs")
}

module.exports.addNewListing = async (req, res, next) => {
    let url = req.file.path;
    let filename = req.file.filename;
    let newlisting = new Listing(req.body.listing);
    newlisting.owner = req.user._id
    newlisting.image = {url, filename}
    await newlisting.save()
    req.flash("success", "New Listing Created")
    res.redirect("/listings")
}

module.exports.showListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
         .populate("owner")
    if (!listing) {
        req.flash("error", "This listing is not exist!")
        res.redirect("/listings")
    }
    console.log(listing);
    res.render("./listings/show.ejs", { listing })
}

module.exports.editListingForm = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findById(id)
    if (!listing) {
        req.flash("error", "This listing is not exist!")
        res.redirect("/listings")
    }
    let originalImageUrl = listing.image.url;
    originalImageUrl = originalImageUrl.replace("/upload", "/upload/w_250")
    res.render("./listings/edit", { listing, originalImageUrl })
}

module.exports.updateListing = async (req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, { ...req.body.listing }, { new: true, runValidators: true })
    if(typeof req.file !== "undefined"){
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = {url, filename}
        await listing.save()
    }
    req.flash("success", "Listing Updated")
    res.redirect(`/listings/${id}`)
}

module.exports.deleteListing = async (req, res) => {
    let { id } = req.params
    let listing = await Listing.findByIdAndDelete(id)
    // console.log(listing);
    req.flash("success", "Listing Deleted")
    res.redirect("/listings")
}