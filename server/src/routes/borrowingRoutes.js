const express = require("express");
const router = express.Router();

const {
    createBorrowing,
    getAllBorrowings,
    getBorrowingById,
    returnEquipment,
    updateOverdueBorrowings
} = require("../controllers/borrowingController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// Borrowing routes
router.get("/", getAllBorrowings);
router.post("/", authorize("Admin", "Lab Assistant"), createBorrowing);

// Overdue update route (Admin only)
router.patch(
    "/overdue/update",
    authorize("Admin"),
    updateOverdueBorrowings
);

// Return equipment
router.patch("/:id/return", authorize("Admin", "Lab Assistant"), returnEquipment);

// Get individual borrowing record
router.get("/:id", getBorrowingById);

module.exports = router;