const express= require("express")
const router = express.Router()
const wrapAsync= require("../utils/wrapAsync.js")
const Listing = require("../models/listing.js")
const {isLoggedIn ,isOwner,validateListing,validateReview}= require("../middleware.js")
const listingController = require("../controllers/listings.js")
const multer = require('multer')
const {storage}= require("../cloudConfig.js")
const upload = multer({storage})


//router.route use case
router.route("/")
.get(wrapAsync(listingController.index))//index routes
.post(isLoggedIn ,
    
    upload.single("listing[image]"),
    validateListing,
        wrapAsync(listingController.createListing)
    )
//new Routes
router.get("/new",isLoggedIn,listingController.renderNewForm)

router.route("/:id")
.get(wrapAsync(listingController.showListing))//show Routes
.put(isLoggedIn,isOwner,upload.single("listing[image]"),validateListing,wrapAsync(listingController.updateListing))//Update Routes
.delete(isLoggedIn,wrapAsync(listingController.destroyListing))//Delete Routes




//edit route
router.get("/:id/edit",isLoggedIn,isOwner,wrapAsync(listingController.renderEditForm))


module.exports = router;