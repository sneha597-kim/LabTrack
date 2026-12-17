const Equipment = require("../models/Equipment");
const Borrowing = require("../models/Borrowing");
const Maintenance = require("../models/Maintenance");

const getDashboardSummary = async (req, res) => {
    try {
        const [
            totalEquipment,
            availableEquipment,
            activeBorrowings,
            overdueBorrowings,
            activeMaintenance
        ] = await Promise.all([
            Equipment.countDocuments({ isRetired: false }),

            Equipment.aggregate([
                { $match: { isRetired: false } },
                {
                    $group: {
                        _id: null,
                        total: { $sum: "$availableQuantity" }
                    }
                }
            ]),

            Borrowing.countDocuments({
                status: { $in: ["Borrowed", "Partially Returned"] }
            }),

            Borrowing.countDocuments({
                status: "Overdue"
            }),

            Maintenance.countDocuments({
                status: { $in: ["Reported", "In Progress"] }
            })
        ]);

        res.status(200).json({
            success: true,
            summary: {
                totalEquipment,
                availableEquipment: availableEquipment[0]?.total || 0,
                activeBorrowings,
                overdueBorrowings,
                activeMaintenance
            }
        });

    } catch (error) {
        console.error("Dashboard summary error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve dashboard summary."
        });
    }
};

module.exports = { getDashboardSummary };