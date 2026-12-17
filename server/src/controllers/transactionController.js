const Transaction = require("../models/Transaction");

const getAllTransactions = async (req, res) => {
    try {
        const transactions = await Transaction.find()
            .populate("performedBy", "name email role")
            .populate("equipment", "name assetTag category")
            .populate("borrowing", "quantity status")
            .populate("maintenance", "issue status priority")
            .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: transactions.length,
            transactions
        });
    } catch (error) {
        console.error("Get transactions error:", error);

        res.status(500).json({
            success: false,
            message: "Failed to retrieve transaction history."
        });
    }
};

module.exports = { getAllTransactions };