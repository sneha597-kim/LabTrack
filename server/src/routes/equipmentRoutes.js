const express = require("express");

const router = express.Router();

const {
    createEquipment,
    getAllEquipment,
    getEquipmentById,
    updateEquipment,
    retireEquipment
} = require("../controllers/equipmentController");

const { protect } = require("../middleware/authMiddleware");
const { authorize } = require("../middleware/roleMiddleware");

router.use(protect);

// View equipment
router.get("/", getAllEquipment);
router.get("/:id", getEquipmentById);

// Admin-only operations
router.post("/", authorize("Admin"), createEquipment);
router.put("/:id", authorize("Admin"), updateEquipment);
router.delete("/:id", authorize("Admin"), retireEquipment);

module.exports = router;