const express = require("express");

const router = express.Router();

const {
    login,
    logout,
    getMe
} = require("../controllers/authController");

const { protect } = require("../middleware/authMiddleware");

router.post("/login", login);
router.post("/logout", logout);

// Protected route
router.get("/me", protect, getMe);

module.exports = router;