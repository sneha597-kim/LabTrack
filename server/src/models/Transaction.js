const mongoose = require("mongoose");

const transactionSchema = new mongoose.Schema(
    {
        type: {
            type: String,
            enum: [
                "Equipment Added",
                "Equipment Updated",
                "Equipment Retired",
                "Borrowed",
                "Returned",
                "Maintenance Reported",
                "Maintenance Completed"
            ],
            required: true
        },

        performedBy: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        equipment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Equipment",
            default: null
        },

        borrowing: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Borrowing",
            default: null
        },

        maintenance: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Maintenance",
            default: null
        },

        description: {
            type: String,
            required: true,
            trim: true
        },

        quantity: {
            type: Number,
            default: 0,
            min: 0
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Transaction", transactionSchema);