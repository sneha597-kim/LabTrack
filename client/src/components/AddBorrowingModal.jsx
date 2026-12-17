
import { useEffect, useState } from "react";
import { X } from "lucide-react";
import api from "../services/api";

const AddBorrowingModal = ({ onClose, onSuccess }) => {
    const [users, setUsers] = useState([]);
    const [equipment, setEquipment] = useState([]);

    const [formData, setFormData] = useState({
        borrower: "",
        equipment: "",
        quantity: 1,
        dueDate: "",
        notes: ""
    });

    const [error, setError] = useState("");
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        const fetchOptions = async () => {
            try {
                const [usersResponse, equipmentResponse] = await Promise.all([
                    api.get("/users"),
                    api.get("/equipment")
                ]);

                setUsers(usersResponse.data.users);
                setEquipment(equipmentResponse.data.equipment);
            } catch (error) {
                setError("Unable to load borrowers or equipment.");
            }
        };

        fetchOptions();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setSubmitting(true);

        try {
            await api.post("/borrowings", {
                ...formData,
                quantity: Number(formData.quantity),
                dueDate: new Date(formData.dueDate).toISOString()
            });

            onSuccess();
            onClose();
        } catch (error) {
            setError(
                error.response?.data?.message ||
                "Unable to create borrowing record."
            );
        } finally {
            setSubmitting(false);
        }
    };

    const selectedItem = equipment.find(
        (item) => item._id === formData.equipment
    );

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-header">
                    <h2>Issue Equipment</h2>
                    <button type="button" onClick={onClose}>
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Borrower</label>
                        <select
                            name="borrower"
                            value={formData.borrower}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select borrower</option>
                            {users.filter(user => user.isActive).map((user) => (
                                <option key={user._id} value={user._id}>
                                    {user.name} ({user.role})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div className="form-group">
                        <label>Equipment</label>
                        <select
                            name="equipment"
                            value={formData.equipment}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select equipment</option>
                            {equipment.filter(item =>
                                !item.isRetired &&
                                item.availableQuantity > 0 &&
                                item.status !== "Maintenance"
                            ).map((item) => (
                                <option key={item._id} value={item._id}>
                                    {item.name} - {item.assetTag} ({item.availableQuantity} available)
                                </option>
                            ))}
                        </select>
                    </div>

                    {selectedItem && (
                        <p>
                            Available quantity: {selectedItem.availableQuantity}
                        </p>
                    )}

                    <div className="form-group">
                        <label>Quantity</label>
                        <input
                            type="number"
                            name="quantity"
                            min="1"
                            max={selectedItem?.availableQuantity || 1}
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Due Date</label>
                        <input
                            type="date"
                            value={formData.dueDate}
                            onChange={(e) =>
                                setFormData({
                                    ...formData,
                                    dueDate: e.target.value
                                })
                            }
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Notes</label>
                        <textarea
                            name="notes"
                            value={formData.notes}
                            onChange={handleChange}
                        />
                    </div>

                    {error && <p className="error-message">{error}</p>}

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
                            disabled={submitting || users.length === 0 || equipment.length === 0}
                        >
                            {submitting ? "Issuing..." : "Issue Equipment"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddBorrowingModal;
