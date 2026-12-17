const Equipment = require("../models/Equipment");
const Transaction = require("../models/Transaction");

// Add new equipment
const createEquipment = async (req, res) => {
    try {
        const {
            name,
            assetTag,
            category,
            description,
            location,
            totalQuantity
        } = req.body;

        if (
            !name ||
            !assetTag ||
            !category ||
            !location ||
            totalQuantity === undefined
        ) {
            return res.status(400).json({
                success: false,
                message: "Please provide all required fields"
            });
        }

        if (
            !Number.isInteger(totalQuantity) ||
            totalQuantity < 1
        ) {
            return res.status(400).json({
                success: false,
                message: "Total quantity must be a positive integer"
            });
        }

        const equipment = await Equipment.create({
            name,
            assetTag,
            category,
            description,
            location,
            totalQuantity,
            availableQuantity: totalQuantity
        });

        await Transaction.create({
            type: "Equipment Added",
            performedBy: req.user._id,
            equipment: equipment._id,
            description: `${totalQuantity} ${name} added to inventory`,
            quantity: totalQuantity
        });

        return res.status(201).json({
            success: true,
            message: "Equipment added successfully",
            equipment
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Asset tag already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to add equipment"
        });
    }
};

// Get all equipment
const getAllEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.find({
            isRetired: false
        }).sort({ createdAt: -1 });

        return res.status(200).json({
            success: true,
            count: equipment.length,
            equipment
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch equipment"
        });
    }
};

// Get equipment by ID
const getEquipmentById = async (req, res) => {
    try {
        const equipment = await Equipment.findOne({
            _id: req.params.id,
            isRetired: false
        });

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        return res.status(200).json({
            success: true,
            equipment
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to fetch equipment"
        });
    }
};

// Update equipment
const updateEquipment = async (req, res) => {
    try {
        const {
            name,
            assetTag,
            category,
            description,
            location,
            totalQuantity
        } = req.body;

        const equipment = await Equipment.findOne({
            _id: req.params.id,
            isRetired: false
        });

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        if (
            totalQuantity !== undefined &&
            (!Number.isInteger(totalQuantity) || totalQuantity < 1)
        ) {
            return res.status(400).json({
                success: false,
                message: "Total quantity must be a positive integer"
            });
        }

        // Calculate units currently unavailable
        const unavailableQuantity =
            equipment.totalQuantity - equipment.availableQuantity;

        if (
            totalQuantity !== undefined &&
            totalQuantity < unavailableQuantity
        ) {
            return res.status(400).json({
                success: false,
                message: "Total quantity cannot be less than unavailable quantity"
            });
        }

        if (name !== undefined) equipment.name = name;
        if (assetTag !== undefined) equipment.assetTag = assetTag;
        if (category !== undefined) equipment.category = category;
        if (description !== undefined) equipment.description = description;
        if (location !== undefined) equipment.location = location;

        if (totalQuantity !== undefined) {
            equipment.totalQuantity = totalQuantity;
            equipment.availableQuantity =
                totalQuantity - unavailableQuantity;
        }

        await equipment.save();

        await Transaction.create({
            type: "Equipment Updated",
            performedBy: req.user._id,
            equipment: equipment._id,
            description: `${equipment.name} details updated`,
            quantity: 0
        });

        return res.status(200).json({
            success: true,
            message: "Equipment updated successfully",
            equipment
        });

    } catch (error) {
        if (error.code === 11000) {
            return res.status(409).json({
                success: false,
                message: "Asset tag already exists"
            });
        }

        return res.status(500).json({
            success: false,
            message: "Failed to update equipment"
        });
    }
};

// Retire equipment
const retireEquipment = async (req, res) => {
    try {
        const equipment = await Equipment.findOne({
            _id: req.params.id,
            isRetired: false
        });

        if (!equipment) {
            return res.status(404).json({
                success: false,
                message: "Equipment not found"
            });
        }

        if (equipment.availableQuantity !== equipment.totalQuantity) {
            return res.status(409).json({
                success: false,
                message: "Cannot retire equipment while units are unavailable"
            });
        }

        equipment.isRetired = true;
        equipment.status = "Retired";

        await equipment.save();

        await Transaction.create({
            type: "Equipment Retired",
            performedBy: req.user._id,
            equipment: equipment._id,
            description: `${equipment.name} retired from inventory`,
            quantity: equipment.totalQuantity
        });

        return res.status(200).json({
            success: true,
            message: "Equipment retired successfully",
            equipment
        });

    } catch (error) {
        return res.status(500).json({
            success: false,
            message: "Failed to retire equipment"
        });
    }
};

module.exports = {
    createEquipment,
    getAllEquipment,
    getEquipmentById,
    updateEquipment,
    retireEquipment
};