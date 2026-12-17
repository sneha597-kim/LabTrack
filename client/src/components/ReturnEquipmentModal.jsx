
import { useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";

const ReturnEquipmentModal = ({ borrowing, onClose, onSuccess }) => {
    const remainingQuantity =
        borrowing.quantity - borrowing.returnedQuantity;

    const [quantity, setQuantity] = useState(remainingQuantity);
    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await api.patch(`/borrowings/${borrowing._id}/return`, {
                quantity: Number(quantity)
            });

            onSuccess();
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to return equipment."
            );
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Return Equipment</h2>
                    <button type="button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <p>
                    <strong>Equipment:</strong> {borrowing.equipment?.name}
                </p>

                <p>
                    <strong>Borrower:</strong> {borrowing.borrower?.name}
                </p>

                <p>
                    <strong>Remaining Quantity:</strong> {remainingQuantity}
                </p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Return Quantity</label>
                        <input
                            type="number"
                            min="1"
                            max={remainingQuantity}
                            step="1"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            required
                        />
                    </div>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <div className="modal-actions">
                        <button
                            type="button"
                            className="secondary-button"
                            onClick={onClose}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="primary-button"
                            disabled={
                                submitting ||
                                Number(quantity) < 1 ||
                                Number(quantity) > remainingQuantity
                            }
                        >
                            {submitting ? "Returning..." : "Confirm Return"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default ReturnEquipmentModal;
