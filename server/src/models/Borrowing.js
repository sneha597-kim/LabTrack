const mongoose = require("mongoose");

const borrowingSchema = new mongoose.Schema(
    {
        borrower: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        equipment: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Equipment",
            required: true
        },

        quantity: {
            type: Number,
            required: true,
            min: 1
        },

        returnedQuantity: {
            type: Number,
            default: 0,
            min: 0
        },

        borrowDate: {
            type: Date,
            default: Date.now
        },

        dueDate: {
            type: Date,
            required: true
        },

        returnDate: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ["Borrowed", "Partially Returned", "Returned", "Overdue"],
            default: "Borrowed"
        },

        notes: {
            type: String,
            default: ""
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Borrowing", borrowingSchema);