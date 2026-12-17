const mongoose = require("mongoose");

const maintenanceSchema = new mongoose.Schema(
    {
        equipment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Equipment",
            required: true
        },

        reportedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        issue: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        priority: {
            type: String,
            enum: ["Low", "Medium", "High", "Critical"],
            default: "Medium"
        },

        status: {
            type: String,
            enum: ["Reported", "In Progress", "Completed"],
            default: "Reported"
        },

        repairCost: {
            type: Number,
            default: 0,
            min: 0
        },

        reportedDate: {
            type: Date,
            default: Date.now
        },

        completedDate: {
            type: Date,
            default: null
        },

        resolutionNotes: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Maintenance", maintenanceSchema);