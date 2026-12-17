const mongoose = require("mongoose");

const equipmentSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            required: true,
            trim: true
        },

        assetTag: {
            type: String,
            required: true,
            unique: true,
            trim: true,
            uppercase: true
        },

        category: {
            type: String,
            required: true,
            trim: true
        },

        description: {
            type: String,
            default: ""
        },

        location: {
            type: String,
            required: true,
            trim: true
        },

        totalQuantity: {
            type: Number,
            required: true,
            min: 1
        },

        availableQuantity: {
            type: Number,
            required: true,
            min: 0
        },

        status: {
            type: String,
            enum: ["Available", "Borrowed", "Maintenance", "Retired"],
            default: "Available"
        },

        condition: {
            type: String,
            enum: ["Good", "Fair", "Damaged"],
            default: "Good"
        },

        isRetired: {
            type: Boolean,
            default: false
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Equipment", equipmentSchema);