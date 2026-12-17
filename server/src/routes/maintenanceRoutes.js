const express = require("express");
const router = express.Router();

const {
    createMaintenance,
    getAllMaintenance,
    getMaintenanceById,
    updateMaintenanceStatus,
    completeMaintenance
} = require("../controllers/maintenanceController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// View maintenance records
router.get("/", getAllMaintenance);
router.get("/:id", getMaintenanceById);

// Report equipment damage
router.post(
    "/",
    authorize("Admin", "Lab Assistant"),
    createMaintenance
);

// Update repair status
router.patch(
    "/:id/status",
    authorize("Admin"),
    updateMaintenanceStatus
);

// Complete maintenance
router.patch(
    "/:id/complete",
    authorize("Admin"),
    completeMaintenance
);

module.exports = router;