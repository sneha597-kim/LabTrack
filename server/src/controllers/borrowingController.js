const Borrowing = require("../models/Borrowing");
const Equipment = require("../models/Equipment");
const Transaction = require("../models/Transaction");

const createBorrowing = async (req, res) => {
    try {
        const { borrower, equipment, quantity, dueDate, notes } = req.body;

        // 1. Validate required fields
        if (!borrower || !equipment || !quantity || !dueDate) {
            return res.status(400).json({
                success: false,
                message: "Borrower, equipment, quantity and due date are required"
            });
        }

        // 2. Validate quantity
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Quantity must be a positive integer"
            });
        }

        // 3. Find equipment
        const equipmentItem = await Equipment.findOne({
            _id: equipment,
            isRetired: false
        });

        if (!equipmentItem) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        // 4. Check equipment status
        if (equipmentItem.status === "Maintenance" || equipmentItem.status === "Retired") {
            return res.status(400).json({
                success: false,
                message: "Equipment is unavailable for borrowing"
            });
        }

        // 5. Check available quantity
        if (equipmentItem.availableQuantity < quantity) {
            return res.status(400).json({
                success: false,
                message: `Only ${equipmentItem.availableQuantity} units are available`
            });
        }

        // 6. Validate borrower
        const User = require("../models/User");

        const borrowerExists = await User.findOne({
            _id: borrower,
            isActive: true
        });

        if (!borrowerExists) {
            return res.status(404).json({
                success: false,
                message: "Borrower not found"
            });
        }

        // 7. Validate due date
        const parsedDueDate = new Date(dueDate);

        if (isNaN(parsedDueDate.getTime()) || parsedDueDate <= new Date()) {
            return res.status(400).json({
                success: false,
                message: "Due date must be a valid future date"
            });
        }

        // 8. Create borrowing record
        const borrowingRecord = await Borrowing.create({
            borrower,
            equipment,
            quantity,
            dueDate: parsedDueDate,
            notes
        });

        // 9. Reduce available quantity
        equipmentItem.availableQuantity -= quantity;

        equipmentItem.status =
            equipmentItem.availableQuantity === 0 ? "Borrowed" : "Available";

        await equipmentItem.save();

        // 10. Record transaction
        await Transaction.create({
            type: "Borrowed",
            performedBy: req.user._id,
            equipment: equipmentItem._id,
            borrowing: borrowingRecord._id,
            description: `${quantity} unit(s) of ${equipmentItem.name} borrowed by ${borrowerExists.name}`,
            quantity
        });

        return res.status(201).json({
            success: true,
            message: "Equipment borrowed successfully",
            borrowing: borrowingRecord
        });

    } catch (error) {
        console.error("Create borrowing error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to create borrowing record"
        });
    }
};

const getAllBorrowings = async (req, res) => {
    try {
        const borrowings = await Borrowing.find()
            .populate("borrower", "name email role")
            .populate("equipment", "name assetTag category location")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: borrowings.length,
            borrowings
        });

    } catch (error) {
        console.error("Get borrowings error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch borrowing records"
        });
    }
};

const getBorrowingById = async (req, res) => {
    try {
        const borrowing = await Borrowing.findById(req.params.id)
            .populate("borrower", "name email role")
            .populate("equipment", "name assetTag category location");

        if (!borrowing) {
            return res.status(404).json({
                success: false,
                message: "Borrowing record not found"
            });
        }

        return res.status(200).json({
            success: true,
            borrowing
        });

    } catch (error) {
        console.error("Get borrowing by ID error:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid borrowing ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to fetch borrowing record"
        });
    }
};

const returnEquipment = async (req, res) => {
    try {
        const { quantity } = req.body;

        // 1. Validate quantity
        if (!Number.isInteger(quantity) || quantity < 1) {
            return res.status(400).json({
                success: false,
                message: "Return quantity must be a positive integer"
            });
        }

        // 2. Find borrowing record
        const borrowing = await Borrowing.findById(req.params.id);

        if (!borrowing) {
            return res.status(404).json({
                success: false,
                message: "Borrowing record not found"
            });
        }

        // 3. Calculate pending quantity
        const pendingQuantity = borrowing.quantity - borrowing.returnedQuantity;

        if (pendingQuantity === 0) {
            return res.status(400).json({
                success: false,
                message: "All equipment has already been returned"
            });
        }

        if (quantity > pendingQuantity) {
            return res.status(400).json({
                success: false,
                message: `Only ${pendingQuantity} unit(s) are pending return`
            });
        }

        // 4. Find equipment
        const equipmentItem = await Equipment.findById(borrowing.equipment);

        if (!equipmentItem) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        // 5. Update returned quantity
        borrowing.returnedQuantity += quantity;

        const fullyReturned =
            borrowing.returnedQuantity === borrowing.quantity;

        borrowing.status = fullyReturned ? "Returned" : "Partially Returned";

        if (fullyReturned) {
            borrowing.returnDate = new Date();
        }

        await borrowing.save();

        // 6. Restore available quantity
        equipmentItem.availableQuantity += quantity;

        if (equipmentItem.status !== "Maintenance" &&
            equipmentItem.status !== "Retired") {
            equipmentItem.status =
                equipmentItem.availableQuantity === 0 ? "Borrowed" : "Available";
        }

        await equipmentItem.save();

        // 7. Record transaction
        await Transaction.create({
            type: "Returned",
            performedBy: req.user._id,
            equipment: equipmentItem._id,
            borrowing: borrowing._id,
            description: `${quantity} unit(s) of ${equipmentItem.name} returned`,
            quantity
        });

        return res.status(200).json({
            success: true,
            message: fullyReturned
                ? "All equipment returned successfully"
                : "Partial return recorded successfully",
            borrowing
        });

    } catch (error) {
        console.error("Return equipment error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to process equipment return"
        });
    }
};

const updateOverdueBorrowings = async (req, res) => {
    try {
        const today = new Date();

        const result = await Borrowing.updateMany(
            {
                dueDate: { $lt: today },
                status: { $in: ["Borrowed", "Partially Returned"] }
            },
            {
                $set: { status: "Overdue" }
            }
        );

        return res.status(200).json({
            success: true,
            message: "Overdue borrowing records updated",
            modifiedCount: result.modifiedCount
        });

    } catch (error) {
        console.error("Overdue update error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to update overdue records"
        });
    }
};

module.exports = {
    createBorrowing,
    getAllBorrowings,
    getBorrowingById,
    returnEquipment,
    updateOverdueBorrowings
};