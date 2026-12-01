
const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");

const {
    uploadCloudinary
} = require("../controllers/uploadController");

// Upload directly to Cloudinary
router.post(
    "/uploadcloud",
    upload.single("file"),
    uploadCloudinary
);

module.exports = router;
