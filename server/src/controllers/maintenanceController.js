const Maintenance = require("../models/Maintenance");
const Equipment = require("../models/Equipment");
const Transaction = require("../models/Transaction");

const createMaintenance = async (req, res) => {
    try {
        const {
            equipment,
            issue,
            description,
            priority
        } = req.body;

        // 1. Validate required fields
        if (!equipment || !issue) {
            return res.status(400).json({
                success: false,
                message: "Equipment and issue are required"
            });
        }

        // 2. Find equipment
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

        // 3. Validate priority
        const validPriorities = ["Low", "Medium", "High", "Critical"];

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid maintenance priority"
            });
        }

        // 4. Create maintenance record
        const maintenanceRecord = await Maintenance.create({
            equipment,
            reportedBy: req.user._id,
            issue,
            description,
            priority
        });

        // 5. Update equipment status
        equipmentItem.status = "Maintenance";
        equipmentItem.condition = "Damaged";

        await equipmentItem.save();

        // 6. Record transaction
        await Transaction.create({
            type: "Maintenance Reported",
            performedBy: req.user._id,
            equipment: equipmentItem._id,
            maintenance: maintenanceRecord._id,
            description: `Maintenance reported for ${equipmentItem.name}: ${issue}`,
            quantity: 0
        });

        return res.status(201).json({
            success: true,
            message: "Maintenance reported successfully",
            maintenance: maintenanceRecord
        });

    } catch (error) {
        console.error("Create maintenance error:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid equipment ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to report maintenance"
        });
    }
};

const getAllMaintenance = async (req, res) => {
    try {
        const maintenanceRecords = await Maintenance.find()
            .populate("equipment", "name assetTag category location status")
            .populate("reportedBy", "name email role")
            .sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: maintenanceRecords.length,
            maintenanceRecords
        });

    } catch (error) {
        console.error("Get maintenance error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to fetch maintenance records"
        });
    }
};

const getMaintenanceById = async (req, res) => {
    try {
        const maintenance = await Maintenance.findById(req.params.id)
            .populate("equipment", "name assetTag category location status")
            .populate("reportedBy", "name email role");

        if (!maintenance) {
            return res.status(404).json({
                success: false,
                message: "Maintenance record not found"
            });
        }

        return res.status(200).json({
            success: true,
            maintenance
        });

    } catch (error) {
        console.error("Get maintenance by ID error:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid maintenance ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to fetch maintenance record"
        });
    }
};

const updateMaintenanceStatus = async (req, res) => {
    try {
        const { status, priority, resolutionNotes, repairCost } = req.body;

        // 1. Find maintenance record
        const maintenance = await Maintenance.findById(req.params.id);

        if (!maintenance) {
            return res.status(404).json({
                success: false,
                message: "Maintenance record not found"
            });
        }

        // 2. Validate status
        const validStatuses = ["Reported", "In Progress"];

        if (status && !validStatuses.includes(status)) {
            return res.status(400).json({
                success: false,
                message: "Invalid status. Use Reported or In Progress."
            });
        }

        // 3. Validate priority
        const validPriorities = ["Low", "Medium", "High", "Critical"];

        if (priority && !validPriorities.includes(priority)) {
            return res.status(400).json({
                success: false,
                message: "Invalid maintenance priority"
            });
        }

        // 4. Validate repair cost
        if (repairCost !== undefined &&
            (typeof repairCost !== "number" ||
             !Number.isFinite(repairCost) ||
             repairCost < 0)) {
            return res.status(400).json({
                success: false,
                message: "Repair cost must be a non-negative number"
            });
        }

        // 5. Update fields
        if (status !== undefined) maintenance.status = status;
        if (priority !== undefined) maintenance.priority = priority;
        if (resolutionNotes !== undefined) maintenance.resolutionNotes = resolutionNotes;
        if (repairCost !== undefined) maintenance.repairCost = repairCost;

        await maintenance.save();

        return res.status(200).json({
            success: true,
            message: "Maintenance status updated successfully",
            maintenance
        });

    } catch (error) {
        console.error("Update maintenance error:", error.message);

        if (error.name === "CastError") {
            return res.status(400).json({
                success: false,
                message: "Invalid maintenance ID"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update maintenance status"
        });
    }
};

const completeMaintenance = async (req, res) => {
    try {
        const { repairCost, resolutionNotes } = req.body;

        // 1. Find maintenance record
        const maintenance = await Maintenance.findById(req.params.id);

        if (!maintenance) {
            return res.status(404).json({
                success: false,
                message: "Maintenance record not found"
            });
        }

        if (maintenance.status === "Completed") {
            return res.status(400).json({
                success: false,
                message: "Maintenance is already completed"
            });
        }

        // 2. Validate repair cost
        if (repairCost !== undefined &&
            (typeof repairCost !== "number" ||
             !Number.isFinite(repairCost) ||
             repairCost < 0)) {
            return res.status(400).json({
                success: false,
                message: "Repair cost must be a non-negative number"
            });
        }

        // 3. Find equipment
        const equipmentItem = await Equipment.findById(maintenance.equipment);

        if (!equipmentItem) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        if (equipmentItem.isRetired) {
            return res.status(400).json({
                success: false,
                message: "Retired equipment cannot be restored"
            });
        }

        // 4. Complete maintenance
        maintenance.status = "Completed";
        maintenance.completedDate = new Date();

        if (repairCost !== undefined) {
            maintenance.repairCost = repairCost;
        }

        if (resolutionNotes !== undefined) {
            maintenance.resolutionNotes = resolutionNotes;
        }

        await maintenance.save();

        // 5. Restore equipment condition and status
        equipmentItem.condition = "Good";
        equipmentItem.status =
            equipmentItem.availableQuantity === 0 ? "Borrowed" : "Available";

        await equipmentItem.save();

        // 6. Record transaction
        await Transaction.create({
            type: "Maintenance Completed",
            performedBy: req.user._id,
            equipment: equipmentItem._id,
            maintenance: maintenance._id,
            description: `Maintenance completed for ${equipmentItem.name}`,
            quantity: 0
        });

        return res.status(200).json({
            success: true,
            message: "Maintenance completed successfully",
            maintenance
        });

    } catch (error) {
        console.error("Complete maintenance error:", error.message);

        return res.status(500).json({
            success: false,
            message: "Failed to complete maintenance"
        });
    }
};

module.exports = {
    createMaintenance,
    getAllMaintenance,
    getMaintenanceById,
    updateMaintenanceStatus,
    completeMaintenance
};