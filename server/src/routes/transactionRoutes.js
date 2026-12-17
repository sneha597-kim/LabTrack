const express = require("express");
const router = express.Router();

const { getAllTransactions } = require("../controllers/transactionController");
const { protect } = require("../middleware/authMiddleware");

router.use(protect);

router.get("/", getAllTransactions);

module.exports = router;